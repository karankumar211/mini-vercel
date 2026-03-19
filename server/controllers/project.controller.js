const builtService = require("../services/built.service");
const gitService = require("../services/git.service");
const UplodeService = require("../services/upload.service");

class projectController {
  static async deployProject(req, res) {
    try {
      // support either gitURL or gitUrl coming from the frontend
      const { gitURL, gitUrl, slug } = req.body;
      const repoLink = gitURL || gitUrl;

      // basic validation with helpful message
      if (!repoLink || !slug) {
        return res
          .status(400)
          .json({ error: "gitUrl (or gitURL) and slug are required" });
      }

      console.log("req.body ", req.body);
      console.log("[project.controller] received deploy request");

      // in production we use redis for queue
      const projectPath = await gitService.cloneRepo(repoLink, slug);

      const buildPath = await builtService.builtProject(slug, projectPath);

      const uplodeResult = await UplodeService.uploadDir(buildPath, slug);
      return res
        .status(200)
        .json({
          message: "cloned sucessfully",
          path: projectPath,
          buildPath: buildPath,
          url: uplodeResult.url,
        });
    } catch (err) {
      console.error("[project.controller] error in deploy project ", err);
      return res.status(500).json({ error: " failed to clone " });
    }
  }
}

module.exports = projectController;
