
// Write a function:

// function canProcessPayment(user, amount) {}
function canProcessPayment(user, amount) {
    // If user is not verified → ❌ reject
    if(!user.isverified){
        return false;
    }
    // If user balance < amount → ❌ reject
    if(user.balance < amount) {
        return false
    }
    // If amount > 1000:
    if(amount > 1000){
        // Only "premium" or "enterprise" users allowed
        return user.customer === "premium" || user.customer === "enterprise"
    }
    // If user is "blocked" → ❌ reject always
    // Otherwise → ✅ allow
    if(user.status === "blocked"){
        return false;
    }
    return true;

}
// function getDiscount(user, cartTotal) {}
function getDiscount(user, cartTotal)  {
    // Rules:
    // If user is not logged in → 0% discount
    if (!user.islogged) {
        return false;
    }
    // If cartTotal < 100 → 0%
    if(cartTotal < 100){
        return false;
    }
    // If user is "silver" → 10%
    if(user.customer ==="silver"){
        return  `${10}%`
    }
    // If "gold" → 20%
    if(user.customer === "gold"){
        return `${20}%`
    }
    // If "platinum":
    if (user.customer === "platinum"){
        // 30% if cartTotal ≥ 500
        // otherwise 25%
        cartTotal >= 500 ? `${30}%` : `${25}%`
    }
}

//function canUpload(user, file) {}
// file:
// { type: "image" | "video" | "document", size: number } // size in MB
// Rules:
function canUpload(user, file) {
    // If user is not active → ❌
    if(!user.isActive){
        return false;
    }
    // "free" users:
    // max size = 5MB
    // only "image"
    if (user.subscription === "free" && file.type ==="image" && file.size === `${5}MB`){
        return true
    }

    // "pro" users:
    // max size = 50MB
    // image + document
    if (user.subscription === "pro" && file.type ==="image" && file.size === `${50}MB`){
        return true
    }
    if (user.subscription === "pro" && file.type ==="document" && file.size === `${50}MB`){
        return true
    }
    // "enterprise":
    // no size limit
    // all types allowed
    if (user.subscription === "enterprise" && file.type ==="image" && file.size === `${1024}MB`){
        return true
    }
    if (user.subscription === "enterprise" && file.type ==="document" && file.size === `${1024}MB`){
        return true
    }
    if (user.subscription === "enterprise" && file.type ==="video" && file.size === `${1024}MB`){
        return true
    }
}


// function canLogin(user) {}
// Rules:
function canLogin(user) {
    // If user.isLocked → ❌
    if(!user.isLocked) {
        return false;
    }
    // If failedAttempts ≥ 5 → lock account → ❌
    if(user.failedAttempt >= 5){
        return setTimeout(() => {
            user.isLocked;
        }, 5000);
    }
    // If passwordExpired → ❌
    if(user.passwordExpired){
        return false
    }
    // If 2FAEnabled:
    if (user.FAEnabled) {
        // must have is2FAVerified === true
        // Otherwise → ✅
        user.isFAVerified === true ? "" : false
        }
}


// function canBookRide(user, rideType) {}
// rideType:
// "economy" | "premium" | "luxury"
function canBookRide(user, rideType) {
    // Rules:
    // If user is banned → ❌
    if(!user.isBanned){
        return false;
    }
    // If wallet < 10 → ❌
    if(user.wallet < 10){
        return false;
    }
    // "economy" → everyone allowed
    if (rideType === "economy"){
        return true;
    }
    // "premium":
    // only users with rating ≥ 4
    if(rideType === "premium" && user.rating >= 4){
        return true
    }
    // "luxury":
    // rating ≥ 4.5
    // AND account age > 1 year
    if(rideType === "luxury" && user.rating >= 4.5 && user.accountAge > 1){
        return true
    }
}