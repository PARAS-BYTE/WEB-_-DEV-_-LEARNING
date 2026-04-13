const express = require("express")

const app = express();

app.get("/contact", (req, res, next) => {
    console.log(req.url, req.method);
    console.log("Contact us Middleware")
    res.send(`
            <form action='/contact' method='POST' >
            <h1> enter Your name </h1>
            <input type='text' name='user' />
            <h2>Enter your gender </h2>
            <input type ='checkbox' name='gender' >
            <input type ='submit' >
            </form>
        `)
})
app.post("/contact", (req, res, next) => {
    console.log(req.url, req.method);
    console.log("Submit middlware")
    res.send(`
                <h1>This is result Page of sumbit</h1>
            `)

})
app.get("/", (req, res, next) => {
    console.log(req.url, req.method)
    console.log("Defualt Middleware")
    res.send(`
            <h1> Welcome to the home page</h1>
            <a href="/contact" > Contact Us</a>
        `)
    
})


app.listen(3001)