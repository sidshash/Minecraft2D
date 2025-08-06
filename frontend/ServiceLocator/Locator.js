export class ServiceLocator{
    static services = new Map();

    static Register(name, service){
        this.services.set(name, service)
    }

    static Get(name) {
        return this.services.get(name);
    }
}