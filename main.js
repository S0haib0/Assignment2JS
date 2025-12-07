const { log } = require("console");
const path = require("path");
const fs = require("fs");
const { EventEmitter } = require("events");
// path and dir

function pathDir() {
  const mypath = path.resolve(
    "C:UserspcOneDriveDesktopAssignmentsBackEndSohaibTarek-SAT&TUE3PM offline-assignment2-01554391257"
  );
  console.log(mypath);
}
// return file name
function fileName() {
  const mypath = path.basename(
    "C:UserspcOneDriveDesktopAssignmentsBackEndSohaibTarek-SAT&TUE3PM offline-assignment2-01554391257./main.js"
  );
  console.log(mypath);
}
//path from an object
function pathFromObject() {
  const mypath = {
    dir: "/folder",
    name: "app",
    ext: ".js",
  };
  console.log(path.format(mypath));
}
// get extension
function getExtension() {
  const mypath = path.resolve(
    "C:UserspcOneDriveDesktopAssignmentsBackEndSohaibTarek-SAT&TUE3PM offline-assignment2-01554391257./main.js"
  );
  console.log(path.extname(mypath));
}
// parse and ret name and ext
function nameAndExtension() {
  const mypath = path.resolve(
    "C:UserspcOneDriveDesktopAssignmentsBackEndSohaibTarek-SAT&TUE3PM offline-assignment2-01554391257./main.js"
  );
  const obj = path.parse(mypath);
  console.log(obj.name);
  console.log(obj.ext);
}
// is absolute
function absoluteCheck() {
  const mypath = path.resolve(
    "C:UserspcOneDriveDesktopAssignmentsBackEndSohaibTarek-SAT&TUE3PM offline-assignment2-01554391257./main.js"
  );
  console.log(path.isAbsolute(mypath));
}
// join
function joinParts() {
  console.log(path.join("src", "components", "app.js"));
}
// resolve path to absolute
function resolvePath() {
  console.log(path.resolve("/main.js"));
}
// join 2 paths
function joiningPaths() {
  p1 = "/pc/me/main.js";
  p2 = "./pizza";
  console.log(path.join(p2, p1));
}

// del a file
function delFile() {
  fs.rm("./delfs.txt", (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("deleted successfully");
    }
  });
}
// new folder
function creatingFolder() {
  fs.mkdirSync("new Folder", (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("created successfulkly");
    }
    console.log("success");
  });
}
// Create an event emitter that listens for a "start" event and logs a welcome message.
function welcomeMsg() {
  const event = new EventEmitter();
  event.on("start", (msg) => {
    console.log(msg);
  });
  event.emit("start", "Welcome");
}
// Emit a custom "login" event with a username parameter
function userNameEvent() {
  const event = new EventEmitter();
  const user = (name) => {
    console.log(`user logged in : ${name}`);
  };
  event.on("login", user);
  event.emit("login", "ahmed");
}

// read log file
function readLogFile() {
  const users = fs.readFileSync("./readfs.txt", "utf-8");
  console.log(users);
}
// write async to  file
function writeAsync() {
  fs.writeFile("write.txt", "hello this is writing in file", (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("success");
    }
  });
}
// dir check
function checkExist() {
  fs.stat("./write.txt", (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("exists");
    }
  });
}
// os
const os = require("os");
function pcCheck() {
  const arch = os.arch();
  const plat = os.platform();
  console.log("platform : " + plat);
  console.log("arch : " + arch);
}
