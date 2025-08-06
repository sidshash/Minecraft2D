import atlas from "../../Assets/Tiles/Atlas.png"
import { Vector } from "../../../Core/Math/Vector";
export class ITile{
   constructor(x = 0, y = 0){
      this.mSize = new Vector(32, 32);
      this.mColor = "black";
      this.mPosition = new Vector(x * this.mSize.mX, y * this.mSize.mY);
      this.mVelocity = new Vector();
      this.mAcceleration = new Vector();
      this.mInverseMass = 1 / 50; 
      this.isReady = false;
      this.mImage = new Image();
      this.mTexCoord = new Vector(); this.LoadTexture(); } Draw(ctx){ if(!this.isReady) return; ctx.save();
      ctx.translate(this.mPosition.mX, this.mPosition.mY);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.mImage, this.mTexCoord.mX, this.mTexCoord.mY,16, 16, 0, 0, this.mSize.mX, this.mSize.mY);
      ctx.restore();
   }
   LoadTexture(){
      this.mImage.src = atlas;
      this.mImage.onload = () => {
        this.isReady = true; 
      }
   }
}