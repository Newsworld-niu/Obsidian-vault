"""Create a single Obsidian review item without editing any existing note.

Use from the Knowledge vault. Input fields are data, not file paths.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import unicodedata


def clean(value, maximum=1100):
    value = unicodedata.normalize("NFC", value).strip()
    value = " ".join(value.split())
    if not value or len(value) > maximum:
        raise ValueError("Missing or oversized field")
    if re.search(r"<!--|#(?:review|flashcards)\b|!\[|<\s*(?:script|iframe|embed|object)\b", value, re.I):
        raise ValueError("Use plain study text without embedded markup or review tags")
    return value


def slug(value, maximum):
    name = re.sub(r"[^\w\u4e00-\u9fff-]+", "-", value, flags=re.UNICODE).strip("_-")
    if not name:
        raise ValueError("Use a short topic name in words")
    return name[:maximum]


def add(root, kind, subject, topic, front, back):
    root = Path(root).resolve(strict=True)
    subject, topic = slug(clean(subject, 30), 22), clean(topic, 75)
    front, back = clean(front, 500), clean(back, 1800)
    folders = {"card":"错题闪卡","chapter":"章节复习","concept":"概念复习"}
    if kind == "card":
        if any("::" in s or "==" in s or s in ("?", "??") for s in (front,back)):
            raise ValueError("Avoid other card separators in the question and answer")
        tag = "#flashcards/" + subject
        body = f"{tag}\n\n{front}\n?\n{back}\n"
    else:
        tag = "#review"
        body = (f"{tag}\n\n# {topic}\n\n## 先合上笔记，试着回答\n\n{front}\n\n"
                f"> [!check]- 回答后再展开核对\n> {back}\n")
    folder = root
    for part in ["学习复习",folders[kind],subject]:
        folder = folder / part
        if folder.is_symlink() or folder.resolve() != folder:
            raise ValueError("Unexpected linked folder")
        folder.mkdir(exist_ok=True)
    name = slug(topic, 56)
    path = folder / (name+".md")
    key = (kind,subject.casefold(),topic.casefold())
    identity = hashlib.sha256(json.dumps(key,ensure_ascii=False).encode()).hexdigest()[:16]
    marker = f"<!-- claudian-learning-{identity} -->"
    text = marker+"\n\n"+body
    flags = os.O_WRONLY | os.O_CREAT | os.O_EXCL | getattr(os, "O_NOFOLLOW", 0)
    try:
        fd = os.open(path,flags,0o600)
    except FileExistsError:
        if path.is_symlink() or not path.is_file():
            raise ValueError("Destination occupied")
        previous = path.read_text(encoding="utf-8")
        if marker not in previous or tag not in previous.splitlines():
            raise ValueError("Different or retired note already exists. Left intact.")
        result = "existing"
    else:
        with os.fdopen(fd,"w",encoding="utf-8") as output:
            output.write(text)
        if path.read_text(encoding="utf-8") != text:
            raise IOError("Verification failed")
        result = "created"
    return dict(status=result,path=path.relative_to(root).as_posix(),tag=tag)


def refresh(root, result):
    # The note is already on disk. Updating the plugin is optional when offline.
    if root.name != "Knowledge":
        return "deferred"
    code = """(async()=>{
      if(app.vault.getName()!=="Knowledge"||app.vault.adapter.getBasePath?.()!==ROOT_LITERAL)return "deferred";
      const s=app.plugins.getPlugin("obsidian-spaced-repetition"),d=s?.dataManager;
      if(!s?.isInitialized||!d||s.uiManager?.isSRInFocus)return "deferred";
      const path=PATH_LITERAL;
      for(let i=0;i<16;i++){
        const f=app.vault.getAbstractFileByPath(path);
        if(!d.syncLock&&f&&app.metadataCache.getFileCache(f)?.tags?.length){
          await d.sync();
          const c=d.osrCore;
          const hit=path.startsWith("学习复习/错题闪卡/")?
            c.reviewableDeckTree.getFlattenedRepItemArray(2,true).some(x=>x.question?.note?.filePath===path):
            [...c.noteReviewQueue.reviewDecks.values()].some(q=>q.newNotes.some(x=>x.path===path)||q.scheduledNotes.some(x=>x.note?.path===path));
          return hit?"recognized":"pending";
        }
        await new Promise(r=>setTimeout(r,150));
      }
      return "deferred"
    })()""".replace("ROOT_LITERAL", json.dumps(str(root),ensure_ascii=False)).replace("PATH_LITERAL", json.dumps(result["path"],ensure_ascii=False)).replace("\n"," ")
    try:
        p = subprocess.run(["/Applications/Obsidian.app/Contents/MacOS/obsidian","vault=Knowledge",
                           "eval","code="+code],capture_output=True,text=True,timeout=9)
        status = p.stdout.strip().split("=> ")[-1]
        if status in ("recognized","pending"):
            return status
    except (OSError, subprocess.TimeoutExpired):
        pass
    return "deferred"


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("kind",choices=["card","chapter","concept"])
    for k in ("subject","topic","front","back"):
        parser.add_argument(k)
    args=parser.parse_args()
    root=Path(__file__).resolve().parents[4]
    if not (root/".obsidian/plugins/obsidian-spaced-repetition/manifest.json").is_file():
        raise SystemExit("Run the installed helper from the Obsidian vault.")
    result=add(root,**vars(args))
    result["queue"]=refresh(root,result)
    print(json.dumps(result,ensure_ascii=False))
