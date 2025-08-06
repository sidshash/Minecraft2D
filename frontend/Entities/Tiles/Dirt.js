import { Vector } from "../../../Core/Math/Vector";
import { ITile } from "./ITile";

export class DirtTile extends ITile{
    constructor(x, y){
        super(x, y);
        this.mColor = "red";
        this.mTexCoord = new Vector(2 * 16, 0);
    }

}