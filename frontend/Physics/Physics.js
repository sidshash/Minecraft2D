import { Vector } from "../../Core/Math/Vector";

export class Physics{
    Update(player, dt) {
        this.dt = dt;
        this.ApplyForces(player);
        this.Integrate(player, dt)

    }
    Integrate(player, dt){
        player.mVelocity = player.mVelocity.add(player.mAcceleration.smult(dt));
        player.mPosition = player.mPosition.add(player.mVelocity.smult(dt));
        player.mAcceleration = new Vector();
    }
    ApplyForces(player){
       player.mForces.push(new Vector(0, 10).smult(40));
       player.mForces.push(player.mVelocity.smult(-2));
       player.mForces.forEach(force => {
        this.ApplyForce(force, player);
       }) 
        // console.log(player.mForces.reduce((old, current) => old.add(current), new Vector()));

       player.mForces = [];
    }
      ApplyForce(force, player){
        let inverseMass = player.mInverseMass;
        let acceleration = force.smult(inverseMass);
        player.mAcceleration = player.mAcceleration.add(acceleration);
    }
    CheckCollison(a, b) {
        b.tiles.forEach(tile => {
            let aMinX = a.mPosition.mX;
            let aMaxX = aMinX + a.mSize.mX;
            let aMinY = a.mPosition.mY;
            let aMaxY = aMinY + a.mSize.mY;
            let bMinX = tile.mPosition.mX;
            let bMaxX = bMinX + tile.mSize.mX;
            let bMinY = tile.mPosition.mY;
            let bMaxY = bMinY + tile.mSize.mY;
            let overlapX =
                aMinX < bMaxX &&
                aMaxX > bMinX;
            let overlapY = aMinY < bMaxY &&
                aMaxY > bMinY;

            if(overlapX && overlapY){
                this.ResolveCollision(a, tile);
            }

        })
    }
    ResolveCollision(a, tile) {
        let aMinX = a.mPosition.mX;
        let aMaxX = aMinX + a.mSize.mX;
        let aMinY = a.mPosition.mY;
        let aMaxY = aMinY + a.mSize.mY;
        let bMinX = tile.mPosition.mX;
        let bMaxX = bMinX + tile.mSize.mX;
        let bMinY = tile.mPosition.mY;
        let bMaxY = bMinY + tile.mSize.mY;
        const overlapX = Math.min(aMaxX, bMaxX) - Math.max(aMinX, bMinX);
        const overlapY = Math.min(aMaxY, bMaxY) - Math.max(aMinY, bMinY);
        const centerA_X = aMinX + a.mSize.mX / 2;
        const centerB_X = bMinX + tile.mSize.mX / 2;
        const centerA_Y = aMinY + a.mSize.mY / 2;
        const centerB_Y = bMinY + tile.mSize.mY / 2;

        let normal;
        let restitution = 0;
        // Resolve smallest axis
        if (overlapX < overlapY) {
            const direction = centerA_X < centerB_X ? -1 : 1;
            a.mPosition.mX += direction * overlapX * 1.01;
            normal = new Vector(direction, 0);
        } else {
            const direction = centerA_Y < centerB_Y ? -1 : 1;
            a.mPosition.mY += direction * overlapY * 1.01;
            normal = new Vector(0, direction);
        }
        let b = tile;
        // Masses
        let invMassA = a.mInverseMass;
        let invMassB = b.mInverseMass;

        // Velocities
        let vA = a.mVelocity;
        let vB = b.mVelocity;

        // Relative velocity
        let rv = vA.sub(vB);

        // Velocity along the normal
        let velAlongNormal = rv.dot(normal);

        // Don't resolve if velocities are separating
        if (velAlongNormal > 0) {
            console.log("No impulse: objects are separating.");
            return;
        }

        // Calculate impulse scalar
        let j = -(1 + restitution) * velAlongNormal / (invMassA + invMassB);

        // Calculate impulse vector
        let impulse = normal.smult(j);

        this.ApplyForce(impulse.div(this.dt), a);
        this.ApplyForce(impulse.div(this.dt).smult(-1), tile);
    }
}