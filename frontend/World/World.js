import { PerlinNoise2D } from "../../Core/Math/PerlinNoise2D.js";
import { Vector } from "../../Core/Math/Vector";
import { Player } from "../Entities/Player/Player";
import {DirtTile} from "../Entities/Tiles/Dirt"
import { StoneTile } from "../Entities/Tiles/Stone";
import { ServiceLocator } from "../ServiceLocator/Locator";
export class World{
    constructor(){
        this.mSize = 64;
        this.mChunkSize = 16;
        this.mChunkCount = this.mSize / this.mChunkSize;
        this.mChunks = new Array(this.mChunkCount);
        this.mPlayer = null;
        ServiceLocator.Register("World", this);
    }
    Generate(entities) {
        for (let y = 0; y < this.mChunkCount; y++) {
            for (let x = 0; x < this.mChunkCount; x++) {
                let chunk = new Chunk(x * 16, y * 16);
                chunk.Generate();
                entities.push(chunk);
            }
        }
        this.mPlayer = new Player(this.mSize / 2 * 32 , -80);
        entities.push(this.mPlayer);
    }
}


class Chunk{
    constructor(x, y){
        console.log(x,y)
        this.mPosition = new Vector(x, y);
        this.mSize = 16;
        this.tiles = [];
    }
    Generate(){
        for (let y = 0; y < 16; y++) {
            for (let x = 0; x < 16; x++) {
                let val = PerlinNoise2D(this.mPosition.mX + x * 0.3, this.mPosition.mY + y * 0.3); // scaled input for smoothness
                if(val > -0.01){
                    if(y + this.mPosition.mY < 3){
                        this.tiles.push(new DirtTile(x + this.mPosition.mX, y + this.mPosition.mY));
                    }else{
                        this.tiles.push(new StoneTile(x + this.mPosition.mX, y + this.mPosition.mY))
                    }
                }
            }
        }
    }
    Draw(ctx){
        this.tiles.forEach(tile => {
           tile.Draw(ctx); 
        });
    }
}