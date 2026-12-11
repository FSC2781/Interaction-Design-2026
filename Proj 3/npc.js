let NPCs = [];

class NPC{
    constructor(_id=0, images=IMAGES["NPCs"][0]){
        this.curRoom = null;
        this.id = _id;
        this.images = images;
        this.cooldownMax = iRandom(5)+1.5;
        this.cooldownTimer = this.cooldownMax;
        this.status = "walk";
        cooldowns.push(this);
        NPCs.push(this);
        this.tint = color(iRandom(255), iRandom(255), iRandom(255));
        this.debugMsg = true;
        this.deathCooldown = 3;
    };

    printDebug(txt=""){
        if (this.debugMsg){
            //console.log(txt);

            let key = "NPC " + this.get_id();
            let msg = "Room " + this.curRoom.get_id();
            debug.add(key, msg);
        }
    }

    move(){
        if (this.get_status() == "walk"){
            console.log("Room ID: " + this.curRoom.get_id());
            let arrDirs = this.get_room().get_dirs();
            let doorIdx = iRandom(arrDirs.length-1);
            let dir = arrDirs[doorIdx];
            //console.log(arrDoors);
            //console.log("doorIdx: " + doorIdx + "\nDoor " + arrDoors[doorIdx] + " is defined")
            let doorsDict = this.curRoom.get_doorsDict();
            console.log("doorsDict: ")
            console.log(doorsDict)
            console.log("dir: ")
            console.log(dir)
            console.log("arrDirs: ")
            console.log(arrDirs)
            console.log("doorIdx: ")
            console.log(doorIdx);
            let nextRoom = doorsDict[dir].enter(this, dir);
            if (nextRoom){this.update_room(nextRoom)};
            this.cooldownTimer = this.cooldownMax;
            console.log("NPC " + this.id + " is in room " + this.curRoom.get_id());
        };
    };

    tick(){
        if (this.cooldownTimer <= 0){this.move()} else {this.cooldownTimer-=deltaToSec()};
        if (this.debugMsg){this.printDebug()};
    };

    die(){
        this.status = "dead";
        console.log("NPC " + this.get_id() + " died");
    };

    get_room(){return this.curRoom;}
    get_image(key){return this.images[key];}
    get_id(){return this.id}
    get_status(){return this.status};
    get_tint(){
        return this.tint;
    }

    update_room(_room){
        if (this.curRoom){ this.curRoom.remove_NPC(this)};
        this.curRoom = _room;
        _room.add_NPC(this);
    }
}