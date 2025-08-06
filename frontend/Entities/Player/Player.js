import { Vector } from "../../../Core/Math/Vector";
import { ServiceLocator } from "../../ServiceLocator/Locator";

export class Player{
    constructor(x, y){
        this.mPosition = new Vector(x, y);
        this.mSize = new Vector(16, 48);
        this.mVelocity = new Vector();
        this.mAcceleration = new Vector();
        this.mInverseMass = 1;
        this.mForces = [];
        this.mForceMultiplier = 200;
        this.mColor = 'blue';
        this.mMousePosition = ServiceLocator.Get("Window").mMousePosition;
    }
    Draw(ctx){
        // console.log(this.mMousePosition)
        let toMouse = new Vector(this.mMousePosition.mX - window.innerWidth / 2, this.mMousePosition.mY - window.innerHeight / 2);
        let norm = toMouse.div(toMouse.mag()).smult(20);
        ctx.save();
        ctx.translate(this.mPosition.mX, this.mPosition.mY);
        ctx.fillStyle = this.mColor;
        ctx.fillRect(0, 0, this.mSize.mX, this.mSize.mY);
        ctx.beginPath();
        ctx.moveTo(0 + this.mSize.mX / 2, 0 + this.mSize.mY / 2.5);
        ctx.lineTo(norm.mX + this.mSize.mX / 2, norm.mY + this.mSize.mY / 2.5);
        ctx.stroke();
        ctx.closePath();
        ctx.restore();
    }
    AddForce(force){
        this.mForces.push(force);
    }
}