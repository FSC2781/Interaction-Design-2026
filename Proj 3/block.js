let blockedDoors = { N: null, E: null, S: null, W: null };

function block(dir){
    let door = monitor.get_room().get_door(dir);
    if (!door) {return};
    if (blockedDoors[dir] == door){
        blockedDoors[dir] = null;
    } else {blockedDoors[dir] = door}
    //blockedDoors[dir] = (blockedDoors[dir] === door) ? null : door;

    // Rebuild every door's state from the slots, so nothing gets stuck blocked
    let dictBlocked = Object.values(blockedDoors);
    for (const door of doors){
        door.blocked = dictBlocked.includes(door);
    }
}