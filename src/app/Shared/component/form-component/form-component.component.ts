import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { IPost } from '../../model/post';
import { postservice } from '../../service/post.service';

@Component({
  selector: 'app-form-component',
  templateUrl: './form-component.component.html',
  styleUrls: ['./form-component.component.scss']
})
export class FormComponentComponent implements OnInit {
  @ViewChild('title') title !: ElementRef
  @ViewChild('content') content !:ElementRef
isInEditMode !: string
  constructor(private service : postservice) { }

  ngOnInit(): void {
  }


  onAddPost(){
    let newobj  : IPost= {
      title : this.title.nativeElement.value,
      body : this.content.nativeElement.value,
      id : Date.now().toString()

    }

    this.title.nativeElement.value = ''
    this.content.nativeElement.value = ''
    

  this.service.onadd(newobj)
  }

}
