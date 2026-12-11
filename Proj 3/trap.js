function trap(){
    let room = monitor.get_room();
    let NPCs = room.get_NPCs();
    if (NPCs.length > 0){NPCs[0].die();}
};