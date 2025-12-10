import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { CardModel } from '../../model/card-model';
import { CardService } from '../../service/card.service';

@Component({
  selector: 'app-card',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.sass',
})
export class Card implements OnInit {
  isUpdate = false;
  listCards: CardModel[] = [];
  formCard: FormGroup = new FormGroup({});
  

  constructor(private fb: FormBuilder, private cardService: CardService) {}

  ngOnInit() {
    this.initForm();
    this.listAllCards();
    this.formCard = new FormGroup({
      id_card: new FormControl(''),
      name: new FormControl(''),
      number: new FormControl(''),
      type: new FormControl(''),
      cvv: new FormControl(''),
      status: new FormControl('')
    });
  }

  initForm() {
    this.formCard = this.fb.group({
      name: [''],
      number: [''],
      type: [''],
      cvv: ['']
    });
  }

  newCard() {
    this.formCard.reset();
    this.isUpdate = false;
  }

  listAllCards() {
    this.cardService.getCards().subscribe(resp=>{
      if(resp){
        this.listCards = [...resp]; 
      }
    });
  }

  selectItem(item: any) {
    this.isUpdate = true;
    this.formCard.controls['id_card'].setValue(item.id_card);
    this.formCard.controls['name'].setValue(item.name);
    this.formCard.controls['number'].setValue(item.number);
    this.formCard.controls['type'].setValue(item.type);
    this.formCard.controls['cvv'].setValue(item.cvv);
    this.formCard.controls['status'].setValue(item.status);
  }

  saveCard() {
    this.formCard.controls['status'].setValue(1);
    this.cardService.saveCard(this.formCard.value).subscribe(resp=>{
      if(resp){
        this.listAllCards();
        this.formCard.reset();
      }
    }); 
  }

  updateCard() {
    this.cardService.updateCard(this.formCard.value).subscribe(resp=>{
      if(resp){

        this.listAllCards();
        this.formCard.reset();
      }
    }); 
  }

  deleteCard(id: number) {
  this.cardService.deleteCard(id).subscribe(resp => {
    if (resp) {
      // eliminar del array local
      this.listCards = this.listCards.filter(c => c.id_card !== id);
    }
  });
}

  trackById(index: number, item: any) {
  return item.id_card;
}

}
