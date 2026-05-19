var http = require ('http');
http.createServer (function (req, res){
    res.writeHead(200, {'content-type': 'text/html'});
    res.write('hello <b> coeg </b>');
    res.end ();
}).listen (8000);

console.log("server running on http://localhost:8000")

