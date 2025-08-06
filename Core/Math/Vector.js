export class Vector{
    constructor(x = 0, y = 0){
        this.mX = x;
        this.mY = y;
    }
    add(other){
        return new Vector(this.mX + other.mX, this.mY + other.mY);
    }
    smult(x){
        return new Vector(this.mX * x, this.mY * x);
    }
    sub(other){
        return new Vector(this.mX - other.mX, this.mY - other.mY);
    }
    div(x){
        return new Vector(this.mX / x, this.mY / x);
    }
    dot(other){
        return this.mX * other.mX + this.mY * other.mY;
    }
    mag(){
        return Math.sqrt(this.mX * this.mX + this.mY * this.mY)
    }
}
