export class Canvas{
    constructor(){
        this.canvas = document.getElementById("canvas");
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.ctx = this.canvas.getContext("2d");
    }
    Draw(){
       let ctx = this.ctx; 
       ctx.clearRect(0, 0, this.canvas.clientWidth, this.canvas.clientHeight);
    }
}