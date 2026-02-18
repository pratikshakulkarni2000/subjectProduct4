import { Component, OnInit } from '@angular/core';
import { Ipro } from '../../models/pro';
import { ProductsService } from '../../service/products.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-products-dashboard',
  templateUrl: './products-dashboard.component.html',
  styleUrls: ['./products-dashboard.component.scss']
})
export class ProductsDashboardComponent implements OnInit {

  prodArr : Array<Ipro> = []

  constructor(
    private _service : ProductsService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetch()
    this.onAdd()
    this.onUpdatePro()
    this.onREmovePro()
  }
  trackById(index : number,p : Ipro){
    return p.id
  }

  fetch(){
    this._service.fetchAllProducts().subscribe(res => {
      console.log(res);
      this._snackbar.opensnackbar(`Data fetched successfully!!!`)
      this.prodArr = res
    })
  }

  onREmovePro(){
    this._service.removeProObs$.subscribe(data => {
      let get = this.prodArr.findIndex(r => r.id === data)
      this.prodArr.splice(get,1)

      this._snackbar.opensnackbar(`Card is removed successfully!!!`)
    })
  }

  onAdd(){
    this._service.newProObs$.subscribe(data => {
      this.prodArr.unshift(data)
       this._snackbar.opensnackbar(`Card is added successfully!!!`)
    })
  }

  onUpdatePro(){
    this._service.updateProObs$.subscribe(data => {
      let get = this.prodArr.findIndex(u => u.id === data.id)
      this.prodArr[get] = data
       this._snackbar.opensnackbar(`Card is updated successfully!!!`)
    })
  }

}
