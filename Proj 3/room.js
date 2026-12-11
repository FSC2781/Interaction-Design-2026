let rooms = [];

class Room{
    constructor({_bg, _id=0}){
        this.bg = _bg;
        // console.log("_bg of " + _id + ":");
        // console.log(_bg);
        this.id = _id;
        this.doors = {
            "N": null,
            "E": null,
            "S": null,
            "W": null,
        };
        this.NPCs = [];
        this.debugMsg = false;
        rooms.push(this);
    };

    printDebug(txt){
        if (this.debugMsg){
            console.log(txt);
        }
    }

    block(dir, bttn){
        console.log("Room.block("+dir+")");
        console.log(dir);
        let dictDoors = this.get_doorsDict();
        console.log(dictDoors);
        if (dictDoors[dir]){dictDoors[dir].block(true, bttn)};
        
    }

    getImage(){
        return this.bg;
    }
    get_doors(){
        let arrDoors = [];
        for (const door of Object.values(this.doors)){
            if (door != null){arrDoors.push(door)};
        }
        console.log(this.doors);
        console.log(arrDoors);
        return arrDoors;
    }
    get_dirs(){
        console.log("get_dirs()")
        let arrDirs = [];
        for (const dir of Object.keys(this.doors)){
            console.log(dir);
            if (this.doors[dir] != null){arrDirs.push(dir)};
        }
        console.log("arrDirs: ");
        console.log(arrDirs);
        return arrDirs;
    }
    get_doorsDict(){
        return this.doors;
    }
    get_door(dir){
        return this.doors[dir];
    }
    get_id(){
        //console.log("Room ID: " + this.id)
        return this.id;
    }
    get_NPCs(){
        return this.NPCs;
    }

    remove_NPC(NPC){
        this.NPCs = this.NPCs.filter(npc => npc != NPC);
    }

    add_NPC(NPC){
        this.NPCs.push(NPC);
    }
    add_door(_door){
        console.log("Adding door: ");
        console.log(_door);
        for (const [dir, room] of Object.entries(_door.sides)){
            console.log("dir: " + dir);
            if (room == this){
                this.get_doorsDict()[dir] = _door;
                return;
            };
        }

        for (const [key, value] of Object.entries(this.doors)){
            this.printDebug(key + ": " + value);
        }
    }
};

class Door{
    constructor({_sides, id="0 - 1", path=[]}){
        this.sides = _sides;
        for (const [key, value] of Object.entries(_sides)){
            this.sides[key] = game.get_room(value);
        }
        //.map(id => game.get_room(id))
        console.log(this.sides);
        for (const room of Object.values(this.sides)){
            room.add_door(this);
            console.log(room.get_id() + "'s doors are ");
            console.log(room.get_doors());
        }
        //this.sides = [game.get_room(_sides[0]), game.get_room(_sides[1])];
        this.blocked = false;
        doors.push(this);
        this.id = id;
        this.path = path;
    }

    enter(_npc){
        console.log("enter(" + _npc.get_id() + ")")
        let curRoom = _npc.get_room();
        let arrSides = this.get_rooms()
        console.log("arrSides: ");
        console.log(arrSides);
        if (!this.blocked){
            if (arrSides[0] == curRoom){
                return arrSides[1];
            } else if (arrSides[1] == curRoom){return arrSides[0]
            } else {console.error("NPC not on in " + arrSides[0].get_id() + " or " + arrSides[1].get_id())};
        }
        return curRoom;
    }

    block(bool, bttn){
        console.log("block("+bool+")");
        this.blocked = bool;
        if (bttn.curBlock != null){
            console.log(bttn);
            bttn.curBlock.blocked = false;
        }
        bttn.curBlock = this;
    };

    render(g){
        for (let lineData of this.path){
            g.push();
            g.strokeWeight(3);
            if (this.blocked){g.fill(255, 0, 0)} else {g.fill(0, 0, 0)}
            g.line(lineData.x1, lineData.y1, lineData.x2, lineData.y2);
            g.pop();
        }
    }

    get_rooms(){
        return (Object.values(this.sides));
    };
    get_id(){
        return this.id;
    }
};