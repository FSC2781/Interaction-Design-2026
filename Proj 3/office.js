class Office{
    constructor(){
        this.room = game.get_room(Tid);
    }
    render(){
        const arrNPCs = this.room.get_NPCs();
        for (let npc of arrNPCs){
            push();
            let img = npc.get_image(npc.get_status());
            tint(npc.get_tint());
            image(img, width/2, height/2);
            tint(255, 255, 255);
            pop();
        }
    };
            
};