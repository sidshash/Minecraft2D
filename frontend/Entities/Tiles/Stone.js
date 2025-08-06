import { Vector } from "../../../Core/Math/Vector";
import { ITile } from "./ITile";

export class StoneTile extends ITile{
    constructor(x, y){
        super(x, y);
        this.mTexCoord = new Vector(1 * 16, 0);
    }
}