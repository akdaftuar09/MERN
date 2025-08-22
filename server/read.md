Node js - Node.js is a free, open-source JavaScript runtime that runs on Windows, Mac, Linux, and more.It lets you execute JavaScript code outside of a web browser, enabling server-side development with JavaScript.
Express js - package, routing, server-side management
why express js - http is difficult to use, express makes this easier, It simplifies building web servers and APIs, Integrates seamlessly with Node.js.
Routing - Routes banane ke process ko hum kehte h routing. /profile /home /contact
middleware - yeh ek aisa fun hota h jo har route se pehle chalta hai, iska matlab saare routes mein koi bhi chale usse pehle middleware chalta h and ussme likha code pehle execute hota h
requst, response and next - req m saara data hota h aane wale user ki request ki taraf ka jaise ki uski location, device info and other things, res mein controls hote hai jinke basis pe hum server se response bhej paate h, next is just a push so that our request moves to the next thing which should be executed.
route parameters - to make any route you can use : at the place where you want to make it dynamic, and to acess there value use req.params. /books/author/:username
dynamic routing - aisa koi bhi route jiska koi ek hissa baar baar same rehta hai and kuch hissa baar baar change hota hai iske liye aap ek dynamic route bana sakte ho /profile/akash, /profile/sam ; /profile/:username
template 
ejs is advanced version of html with superpower, you can do calculation , you can do javascript inside html
ejs setup - 
1) ejs install - npm i ejs
2) configure ejs - app.set("view engine, "ejs);
3) ek views folderbanao
4) usmein ejs files banao
5) send ki jagh render karo => render karte waqt aap views folder ke anadar ke file ka naam likhe aur .ejs use na kare
template engines - ek markup style jo ki baad mein convert ho jayegi html mein
static files - images, css, frontend js ko set up karne ke liye
1) create a folder called public
2) create three folders inside it - images, stylesheets and javascripts
3) configure the express static in script.js file
4) understand the path