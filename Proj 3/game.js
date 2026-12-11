class Game{
    constructor(){
        this.status = "Playing";
        this.spawnCooldown = 0;
        this.spawnCooldownMax = iRandom(10)+5;
    };

    update(){
        if (this.status == "Playing"){
            for (const obj of cooldowns){
                obj.tick();
            };
        };
        
        if (this.spawnCooldown <= 0){
            let newNPC = new NPC(0, IMAGES["NPCs"][iRandom(1)]);
            newNPC.update_room(this.get_room(0));
            this.spawnCooldownMax = iRandom(10)+5;
            this.spawnCooldown = this.spawnCooldownMax;
        } else {this.spawnCooldown-=deltaToSec()};

        for (let room of rooms){
            for (let NPC of room.get_NPCs()){
                if (NPC.get_status() == "dead"){
                    if (NPC.deathCooldown > 0){
                        NPC.deathCooldown-=deltaToSec();
                    } else {
                        room.remove_NPC(NPC);
                    }
                }
            }
        }
    };

    render(){
        /// VISUALS ///
        background(220);
        imageMode(CENTER);
        image(ph, centerX, centerY, room_width, room_height);

        /// Renders
        office.render();
        for (const button of buttons["Office"]){button.render()}
        monitor.render();
        for (const button of buttons["Monitor"]){button.render()}
    };

    logic(){
        if (this.get_room(Tid).get_NPCs().length > 0){this.gameOver()};
    };

    gameOver(){
        //console.log(office.get_NPCs());
        this.status = "Game Over";
        monitor.power(false);
        for (const bttnArr of Object.values(buttons)){
            for (const bttn of bttnArr){
                bttn.active = false;
            }   
        }
        push();
        imageMode(CORNER);
        tint(255, 150);
        image(IMAGES["game over"], 0, 0);
        pop();
    };

    get_room(id){
        //console.log("ID: " + id)
        for (let rm of rooms){
            if (rm.get_id() == id){
                //console.log("Room " + id + " found!")
                return rm;
            }
        }
        return false;
    };
};