/// Camera Monitor ///

class Camera_Monitor{
    constructor(){
        this.active = false;
        this.width = room_width*0.9;
        this.height = room_height*0.9
        this.graphic = createGraphics(this.width, this.height);
        this.curCam = game.get_room(0);
        this.buttons = [];
        this.debugMsg = false;
    };

    printDebug(txt){
        if (this.debugMsg){
            console.log(txt);
        }
    }

    render(){
        let g = this.graphic;
        g.push();
        push();

                rectMode(CENTER);
        // Focus //
        if (this.active){
                    fill(0, 0, 0, 150);
        rect(room_width/2, room_height/2, room_width, room_height)
        }



        // Cam //
        // background
        g.imageMode(CENTER)
        //let monitor = createGraphics(room_width*0.5, room_height*0.5);
        g.background(100, 255, 100);
        //console.log("Before curbg...");
        //console.log(this.curCam);
        let curBG = this.curCam.getImage();
        
        this.graphic.image(curBG, room_width/2, room_height/2);
        //console.log(curBG);

        // NPCs
        const arrNPCs = this.curCam.get_NPCs();
        const spacing = room_width_monitor/(arrNPCs.length+1);
        let i = 1;
        for (let npc of arrNPCs){
            this.printDebug("NPC " + npc.get_id() + " displayed");
            let img = npc.get_image(npc.get_status());
            g.tint(npc.get_tint());
            g.image(img, spacing*i, height/2);
            g.tint(255, 255, 255);
            //console.log("npc shown");
            i++;
        }

        // // Path
        // for (let door of doors){
        //     door.render(this.graphic);
        // }

        if (this.active){g.image(IMAGES["map"], room_width_monitor*0.8, room_height_monitor*0.37, 395*0.8, 515*0.8)};

        // buttons
        //console.log("Rendering button");
        for (let button of Object.values(buttons["Camera"])) {
            //console.log(button);
            button.render()
        };

        if (this.active){
            g.fill(255, 255, 0);
            g.rect(room_width_monitor*0.78, room_height_monitor*0.6, 50, 50);
        }

        // Top //
        if (this.active){
            strokeWeight(10);
            stroke(100, 100, 255);
            fill(0, 0, 0, 0);
            rect(room_width/2, room_height/2, this.width, this.height);
        }
        
        //let debugMod = deltaToSec()*10;
        if (this.active){   
            
            let debugMod = 1;
            image(this.graphic, room_width/2, room_height/2, room_width_monitor*debugMod, room_height_monitor*debugMod);
        } else {
            let debugMod = 0.23;
            image(this.graphic, room_width*(0.35), room_height/2*(1.05), room_width*debugMod, room_height*debugMod);
        }
        pop();
        g.pop();
    };

    power(isOn=null){
        if (isOn != null){
            this.active = isOn;
            return
        }
        this.active = !this.active;
        for (const bttn of Object.values(buttons["Camera"])){
            bttn.active = !bttn.active;
        }
        for (const bttn of Object.values(buttons["Office"])){
            bttn.active = !bttn.active;
        }
        //testNPC.move(); // DEBUGGING
    }

    switchCam(_roomID){
        console.log("_roomID: " + _roomID);
        this.curCam = game.get_room(_roomID);
    };

    get_room(){
        return this.curCam;
    }
};