const simplelog = function(message) {
    console.log(message);
}

const errorLog = function(message) {
    console.log("*** " + message + " ***");
}

function statusUpdate(message, formatFunc) {
    formatFunc(message);
}

statusUpdate("Status started successfully", simplelog);
statusUpdate("Connection Timeout", errorLog);