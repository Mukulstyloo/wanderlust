const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const {isLoggedIn, isOwner, validation} = require("../middleware");
const multer = require("multer");
const {storage} = require("../cloudConfig");
const upload = multer({storage})

const listingController = require("../controllers/listing");

router
    .route("/")
    .get(wrapAsync(listingController.index)) //index
    .post( isLoggedIn,upload.single("listing[image]"),validation, wrapAsync(listingController.createListing)); //create

//new
router.get("/new",isLoggedIn,listingController.renderNewForm);

router  
     .route("/:id")
     .put( isLoggedIn,isOwner,upload.single("listing[image]"), validation, wrapAsync(listingController.updateListing)) //update
     .get( wrapAsync(listingController.showListing)) //show
     .delete(isLoggedIn, wrapAsync(listingController.destroyListing)) //delete


//edit
router.get("/:id/edit", isLoggedIn, wrapAsync(listingController.renderEditForm));

module.exports = router;