import { Component, OnInit } from '@angular/core';
import {  FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductsService } from '../../service/products.service';
import { Ipro } from '../../models/pro';

@Component({
  selector: 'app-products-form',
  templateUrl: './products-form.component.html',
  styleUrls: ['./products-form.component.scss']
})
export class ProductsFormComponent implements OnInit {


  prodForm !: FormGroup
  isInEditMode : boolean = false
  editId !: string

  constructor(
    private _prodService : ProductsService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.patch()
  }

  createForm(){
    this.prodForm = new FormGroup({
      name : new FormControl(null,[Validators.required]),
      overview : new FormControl(null,[Validators.required]),
      image : new FormControl(null,[Validators.required]),
    })
  }

  get f() {
    return this.prodForm.controls
  }

  onSubmit(){
    if(this.prodForm.valid){
      let obj = this.prodForm.value
      console.log(obj);

      this._prodService.createProd(obj).subscribe(res => {
       console.log(res)
        this.prodForm.reset()

        this._prodService.setNewPro({...obj,id:res.name})
      })
      
    }
  }


  patch(){
    this._prodService.editProObs$.subscribe(res => {
      this.isInEditMode = true
      this.prodForm.patchValue(res)
      this.editId = res.id
    })
  }

  onUpdate(){
    if(this.prodForm.valid){
      let obj : Ipro = {
        ...this.prodForm.value,
        id : this.editId
      }
      console.log(obj);
      
      this._prodService.updatePro(obj).subscribe(res => {
        this.isInEditMode = false
        this.prodForm.reset()
        this._prodService.setUpdatePro(obj)
      })
    }
  }

}
