class Producto{
    constructor (nombre, precio, categoria){
        this.nombre = nombre
        this._precio = precio
        this.categoria = categoria
    }

    get precioConIVA(){
        return 1.21 * this.precio 
    }

    set precio(valor){
        if (valor < 0){
            throw new Error('El precio no puede ser negativo')
        }
        this._precio = valor
    }

    get precio(){
        return this._precio
    }

    aplicarDescuento(porcentaje){
        this._precio =  this._precio * (1 - porcentaje/100)
    }

    static compararPrecios(producto1, producto2){
        if (producto1.precio > producto2.precio){
            return producto2
        }else{
            return producto1
        }
    }
}

