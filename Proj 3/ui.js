/// Button - Rectangle ///
let buttons = {
    "Office": [],
    "Monitor": [],
    "Camera": []
};


class Button_Rect{
    constructor({_x, _y, _c, _method, _w, _h=_w, _graphic=window, _active=false, key="Office", name=undefined, hasCooldown=false, cooldownMax=0}){
        this.x = _x;
        this.y = _y;
        this.c = _c;
        this.method = _method;
        this.w = _w;
        this.h = _h;
        this.graphic = _graphic;
        //if (this.graphic == window){buttons[key].push(this)};
        buttons[key].push(this)
        cooldowns.push(this);
        this.offsetX = 0;
        this.offsetY = 0;
        this.active = _active;
        this.name = name;
        this.cooldown = 0;
        this.cooldownMax = cooldownMax;
        this.hasCooldown = hasCooldown;
    };

    render(){
        const g = this.graphic;
        g.push();
        g.rectMode(CENTER);
        g.fill(this.c);
        g.rect(this.x, this.y, this.w, this.h)
        g.pop();
    }

    clicked(){
        let left_x = this.x - this.w/2;
        let top_y = this.y - this.h/2;
        if (mouseX+this.offsetX > left_x &&
            mouseX+this.offsetX < left_x + this.w &&
            mouseY+this.offsetY > top_y &&
            mouseY+this.offsetY < top_y + this.h){
                console.log("CLICKED");
                return true;
            } else {return false};
    };

    action(){
        if ((this.hasCooldown && this.cooldown <= 0) || (!this.hasCooldown)){
            this.method();
            this.cooldown = this.cooldownMax;
        };
    };

    tick(){
        if (this.cooldown > 0){
            this.cooldown-=deltaToSec();
            console.log(this.name + " cooldown: " + this.cooldown);
        }
    }

}

class Camera_Button extends Button_Rect{
    constructor({_room, _newX, _newY}){
        //this.button = new Button_Rect(_x, _y, color(100), monitor.switchCam.bind(monitor, _room.id), 100, 75, monitor.graphic);
        super({_x: _newX, _y: _newY, _c: color(100), _method: monitor.switchCam.bind(monitor, _room), _w: 80, _h: 60, _graphic: monitor.graphic, key: "Camera", name: "Cam Button"});
        console.log("_room: " + _room);
        this.room = game.get_room(_room);
        //buttons["Camera"].push(this);
        //monitor.buttons.push(this);
        this.offsetX = -(room_width - monitor.width)/2;
        this.offsetY = -(room_height - monitor.height)/2;
        //console.log("offsetX: " + this.offsetX + "; offsetY: " + this.offsetY + "\n"
            // + "Cam button x: " + this.x + "; Cam button y: " + this.y + "\n "
            // + "w/offset: x: " + (this.x + this.offsetX) + "; y: " + (this.y + this.offsetY));
    };

    render(){
        if (this.active){
            //console.log("Active: " + this.active);
            const g = this.graphic;
            g.push();
            g.rectMode(CENTER);
            g.fill(this.c);
            if (this.room.get_NPCs().length > 0) {g.fill(100, 10, 10)}
            g.rect(this.x, this.y, this.w, this.h)
            g.fill(255, 255, 255);
            g.text("Rm: " + this.room.get_id(), this.x, this.y);
            g.pop();
        }
    }
};

class Trap_Button extends Button_Rect{
    constructor(){
        super({_x: width*0.3, _y: height*0.8, _c: color(0, 255, 0), _method: trap.bind(null), _w: 100, key: "Office", name: "Trap button",
            hasCooldown: true, cooldownMax:10
        });
        //this.curRoom = rooms[0];
        this.active = true;
        //buttons["Office"].push(this);
        // this.cooldown = 0;
        // this.cooldownMax = 10;
    };

    render(){
        const g = this.graphic;
        g.push();
        g.rectMode(CENTER);
        g.fill(this.c);
        g.rect(this.x, this.y, this.w, this.h)
        g.fill(0, 0, 0);
        g.textAlign(CENTER);
        let str = "Trap\n";
        if (this.cooldown > 0){str+=this.cooldown.toFixed(1)}
        g.text(str, this.x, this.y);
        g.pop();
    }
};

class Block_Button extends Button_Rect{
    constructor({dir, x=width*0.8, y=height*0.7}){
        console.log("Block_Button.constructor");
        console.log("dir: " + dir);
        super({_x: x, _y: y, _c: color(255, 0, 0), _method: block.bind(null, dir), _w: 50, key: "Office", name: str(dir + " block button"),
            _active: true, cooldownMax: 0, hasCooldown:false});
        this.dir = dir;
    };

    render(){
        const g = this.graphic;
        g.push();
        g.rectMode(CENTER);
        g.fill(this.c);
        g.rect(this.x, this.y, this.w, this.h)
        g.pop();
        g.fill(0, 0, 0);
        g.textAlign(CENTER);
        let str = this.dir + "\n";
        if (blockedDoors[this.dir]){str+=blockedDoors[this.dir].get_id()};
        g.text(str, this.x, this.y);
    }
};