/// Inspired by SpeedTV's recreation of Five Nights at Freddy's ///
let IMAGES = {};
let cooldowns = [];
let doors = [];

let room_width = 1248;
let room_height = 702;

let room_width_monitor = room_width*0.9;
let room_height_monitor = room_height*0.9;

let centerX, centerY, monitor;

let Tid = 5;



function preload(){
  ph = loadImage("Assets/Placeholders/Dungeon_Manager.png");
  IMAGES["rooms"] = {
    0: loadImage("Assets/Rooms/room_00.png"),
    1: loadImage("Assets/Rooms/room_01.png"),
    2: loadImage("Assets/Rooms/room_02.png"),
    3: loadImage("Assets/Rooms/room_01.png")
  };
  IMAGES["NPCs"] = {
    0: {"walk": loadImage("Assets/NPCs/00/00_walk.png"),
      "dead": loadImage("Assets/NPCs/00/00_dead.png")

    }
  };
  IMAGES["game over"] = loadImage("Assets/Splashscreens/gameover.png");
  IMAGES["map"] = loadImage("Assets/map.png");
};

function setup() {
  createCanvas(room_width, room_height);
  
  game = new Game();
  /// Monitor
  monitor = new Camera_Monitor();
  console.log("Monitor");
  console.log(monitor);
  function test(){monitor.power()}
  let test_txt = "BUTTON CLICKED";

  
  const WORLD = {
    "Rooms": {
      "Room 00": {_bg: IMAGES["rooms"][0], _id: 0},
      "Room 01": {_bg: IMAGES["rooms"][1], _id: 1},
      "Room 02": {_bg: IMAGES["rooms"][2], _id: 2},
      "Room 03": {_bg: IMAGES["rooms"][3], _id: 3},
      "Room 04": {_bg: IMAGES["rooms"][3], _id: 4},
      "Room T": {_bg: IMAGES["rooms"][3], _id: Tid}
    },
    "Doors": {
      "Room 00 - Room 01": {_sides: {"W": 0, "E": 1}, id: "0 - 1", path:[
        {x1: room_width_monitor*0.8, y1: room_height_monitor*0.3, x2: room_width_monitor*0.7, y2: room_height_monitor*0.3}
      ]},
      "Room 00 - Room 02": {_sides: {"W": 2, "E": 0}, id: "0 - 2", path:[
        {x1: room_width_monitor*0.8, y1: room_height_monitor*0.3, x2: room_width_monitor*0.9, y2: room_height_monitor*0.3}
      ]},
      "Room 00 - Room 03": {_sides: {"S": 0, "N": 3}, id: "0 - 3", path:[
        {x1: room_width_monitor*0.8, y1: room_height_monitor*0.3, x2: room_width_monitor*0.8, y2: room_height_monitor*0.5}
      ]},
      "Room 00 - Room 04": {_sides: {"N": 0, "S": 4}, id: "0 - 4", path:[
        {x1: room_width_monitor*0.8, y1: room_height_monitor*0.3, x2: room_width_monitor*0.8, y2: room_height_monitor*0.1}
      ]},
      "Room 01 - Room T": {_sides: {"S": 1, "W": Tid}, id: "1 - T", path:[
        {x1: room_width_monitor*0.7, y1: room_height_monitor*0.3, x2: room_width_monitor*0.7, y2: room_height_monitor*0.7},
        {x1: room_width_monitor*0.7, y2: room_height_monitor*0.7, x2: room_width_monitor*0.8, y2: room_height_monitor*0.7}
      ]},
      "Room 02 - Room T": {_sides: {"S": 2, "E": Tid}, id: "2 - T", path:[
        {x1: room_width_monitor*0.9, y1: room_height_monitor*0.3, x2: room_width_monitor*0.9, y2: room_height_monitor*0.3}
      ]},
      "Room 03 - Room T": {_sides: {"S": 3, "N": Tid}, id: "3 - T", path:[
        {x1: room_width_monitor*0.8, y1: room_height_monitor*0.5, x2: room_width_monitor*0.9, y2: room_height_monitor*0.3}
      ]},
      "Room 04 - Room 2": {_sides: {"S": 4, "N": 2}, id: "4 - 2", path:[
        {x1: room_width_monitor*0.8, y1: room_height_monitor*0.1, x2: room_width_monitor*0.9, y2: room_height_monitor*0.3}
      ]},
      "Room 04 - Room T": {_sides: {"S": 4, "N": Tid}, id: "4 - T", path:[
        {x1: room_width_monitor*0.8, y1: room_height_monitor*0.1, x2: room_width_monitor*0.9, y2: room_height_monitor*0.3}
      ]}
    },
    "Buttons": {
      "Camera": {
        "Button 00": {_room: 0, _newX: room_width_monitor*0.8, _newY: room_height_monitor*0.3},
        "Button 01": {_room: 1, _newX: room_width_monitor*0.7, _newY: room_height_monitor*0.3},
        "Button 02": {_room: 2, _newX: room_width_monitor*0.9, _newY: room_height_monitor*0.3},
        "Button 03": {_room: 3, _newX: room_width_monitor*0.8, _newY: room_height_monitor*0.5},
        "Button 04": {_room: 4, _newX: room_width_monitor*0.8, _newY: room_height_monitor*0.1}
      },
      "Office": {
        "Block N": {dir: "N"},
        "Block E": {dir: "E", x:room_width*0.9, y:room_height*0.8},
        "Block S": {dir: "S", x:room_width*0.8, y:room_height*0.9},
        "Block W": {dir: "W", x:room_width*0.7, y:room_height*0.8}
      },
      "Monitor": {
        "Power": {_x: width/2, _y: height*0.8, _c: color(50, 50, 200), _method: test.bind(null, test_txt), _w: 100, _h: 100, _graphic: window, _active: true, name: "Power", key: "Monitor"}
      },
    }
  };
  /// Create Objects ///
  
  debug = new debugScreen();
  //office = new Office();

  /// Create roooms
  for (let [key, value] of Object.entries(WORLD["Rooms"])){
    new Room(WORLD["Rooms"][key]);
    console.log(rooms[rooms.length-1])
  };
  for (let [key, value] of Object.entries(WORLD["Doors"])){
    new Door(WORLD["Doors"][key])
    console.log(doors[doors.length-1]);
  };
  monitor.switchCam(0);

  office = new Office();

  new Button_Rect(WORLD["Buttons"]["Monitor"]["Power"]);

  centerX = width/2;
  centerY = height/2;

  testNPC = new NPC(0, IMAGES["NPCs"][0]);
  testNPC.update_room(game.get_room(0));
  
    /// Create Buttons
  for (let bttn of Object.values(WORLD["Buttons"]["Camera"])){
    new Camera_Button(bttn);
  };
  for (let bttn of Object.values(WORLD["Buttons"]["Office"])){
    console.log("Creating Block Buttons")
    console.log(bttn);
    new Block_Button(bttn);
  };

  /// Trap Button
  new Trap_Button();
}

function draw() {
  game.update();
  game.render();
  game.logic();
  //debug.render();
}

function mouseClicked(){
  console.log("x: " + mouseX + "; y: " + mouseY);
  for (let button of Object.values(buttons)){
    for (let bttn of button){
      if (bttn.clicked() && bttn.active){
        bttn.action();
      }
    }
  };

}