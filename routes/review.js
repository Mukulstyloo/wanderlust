const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync");
const {reviewValidation, isLoggedIn, isReviewAuthor} = require("../middleware");

const reviewController = require("../controllers/review");





//review post
router.post("/",isLoggedIn,reviewValidation,wrapAsync(reviewController.createReview));

//review delete
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports = router;