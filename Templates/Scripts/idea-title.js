// QuickAdd「记想法」取文件名时调用（见 Style Guide 的 Idea Properties）。
// 1. 填了还没有的项目名，就用 Project Template 建好项目页。
// 2. 用想法的第一行当文件名，去掉文件名和双链里不能用的字符。
const clean = (text) =>
  Array.from(
    String(text ?? "")
      .split("\n")[0]
      .replace(/[\\/:*?"<>|#^[\]]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^\.+|[. ]+$/g, "")
  )
    .slice(0, 60)
    .join("")
    .trim();

module.exports = async ({ app, quickAddApi, variables }) => {
  const key = Object.keys(variables).find((k) => k.startsWith("FILE:folder=Projects"));
  const picked = String(variables[key] ?? "");
  const project = picked.startsWith("@file:") ? "" : clean(picked.replace("@filecustom:", ""));

  if (project) {
    let page = app.vault
      .getMarkdownFiles()
      .find((f) => f.parent.path === "Projects" && f.basename.toLowerCase() === project.toLowerCase());
    if (!page) {
      const template = await app.vault.read(app.vault.getFileByPath("Templates/Project Template.md"));
      const today = quickAddApi.date.now("YYYY-MM-DD");
      page = await app.vault.create(`Projects/${project}.md`, template.replaceAll("{{date}}", today));
    }
    variables[key] = `@file:${page.path}`;
  }

  return clean(variables.value) || quickAddApi.date.now("YYYY-MM-DD HHmmss");
};
