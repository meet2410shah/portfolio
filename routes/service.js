const router = require("express").Router();

const valid_service = require("../middleware/check_service");
const { render, create } = require("../controller/user");

router.get("/:service", valid_service, render);
router.post("/:service", valid_service, create);

module.exports = router;
