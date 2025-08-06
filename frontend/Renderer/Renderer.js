import { Canvas } from "./Canvas";
import { Vector } from "../../Core/Math/Vector";
import { ServiceLocator } from "../ServiceLocator/Locator";
export class Renderer{
    constructor(){
        ServiceLocator.Register("Renderer", this);
        this.mCanvas = new Canvas();
        this.mPlayer = ServiceLocator.Get("World").mPlayer;
    }
    Render(entities) {
        this.mCamera = this.mPlayer.mPosition;
        let cvs = this.mCanvas.canvas;
        let width = cvs.width;
        let height = cvs.height;
        let ctx = this.mCanvas.ctx;
        this.mCanvas.Draw();
        ctx.save();
        ctx.translate(width / 2 - this.mCamera.mX, height / 2 - this.mCamera.mY);
        entities.forEach(entity => {
            entity.Draw(this.mCanvas.ctx);
        });
        
        ctx.restore();
    }
}