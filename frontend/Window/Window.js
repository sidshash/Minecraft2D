import { Vector } from "../../Core/Math/Vector";
import { ServiceLocator } from "../ServiceLocator/Locator";

let keys = {};
export class Window{
    constructor(){
        let width = window.innerWidth;
        let height = window.innerHeight;
        this.mSize = new Vector(width, height);
        this.mWorld = ServiceLocator.Get("World");
        ServiceLocator.Register("Window", this);
        this.mMousePosition = new Vector();
        this.mKeys = {};
    }
    Init(){
        this.SetHandler();
    }
    SetHandler() {
        window.addEventListener("keydown", this.OnKeyDown);
        window.addEventListener("keyup", this.OnKeyUp);
        window.addEventListener("mousemove", this.OnMouseMove);
    }
    
    OnKeyDown = e => {
        let key = e.keyCode;
        console.log(key)
        let keys = this.mKeys;
        switch(key){
            case 32:
                keys.SPC = true;
                break;
            case 65:
                keys.A = true;
                break;
            case 83:
                keys.S = true;
                break;
            case 68:
                keys.D = true;
                break;
        }
    }

    OnKeyUp = e => {
  let key = e.keyCode;
        let keys = this.mKeys;
        switch(key){
            case 32:
                keys.SPC = false;
                break;
            case 65:
                keys.A = false;
                break;
            case 83:
                keys.S = false;
                break;
            case 68:
                keys.D = false;
                break;
        }
    }

    OnMouseMove = e => {
        this.mMousePosition.mX = e.clientX;
        this.mMousePosition.mY = e.clientY;
    }
    Update(){


    }
}
