import { ServiceLocator } from "./ServiceLocator/Locator";
import { Renderer } from "./Renderer/Renderer";
import { World } from "./World/World";
import { Window } from "./Window/Window";
import { Physics } from "./Physics/Physics";

class Application{
    constructor(){
    ServiceLocator.Register("Application", this);
    this.mWorld = new World();
    this.mEntities = [];
    this.mRenderer = null;
    this.mWindow = new Window();
    this.Running = false;
    this.mPhysics = new Physics();
    }
    OnStart() {
        this.mWindow.Init();
        this.mWorld.Generate(this.mEntities);
        this.mRenderer = new Renderer();    
        this.Running = true;
        this.lastTime = performance.now();
    }
    Start(){
        this.OnStart();
        this.Run();
    }
    Run = () => {
        if(!this.Running) return;
        let now = performance.now();
        let dt = (now - this.lastTime) / 1000;
        for(let i = 0; i < this.mEntities.length; i++){
            if(this.mWorld.mPlayer != this.mEntities[i])
            this.mPhysics.CheckCollison(this.mWorld.mPlayer, this.mEntities[i]);
        }

        this.mWindow.Update();
        this.mPhysics.Update(this.mWorld.mPlayer, dt);
        this.mWorld.mPlayer.Update();
        this.mRenderer.Render(this.mEntities);
        this.lastTime = now;
        requestAnimationFrame(this.Run)
    }
}

let application = new Application();

application.Start();