class debugScreen{
    constructor(){
        this.messages = {};
    };

    render(){
        push();
        rectMode(CORNER);
        fill(0);
        rect(0, 0, 500, 100);

        let i = 0;
        fill(255);
        for (const [key, value] of Object.entries(this.messages)){
            let msg = key + ": " + value;
            text(msg, 0, 10*i);
            i++;
        }
        pop();
    }

    add(key, txt){
        this.messages[key] = txt;
        //console.log(key + ": " + txt);
    }
}