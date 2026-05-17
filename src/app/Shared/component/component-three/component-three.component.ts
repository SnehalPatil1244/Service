import { Component, OnInit } from '@angular/core';
import { IPost } from '../../model/post';
import { postservice } from '../../service/post.service';

@Component({
  selector: 'app-component-three',
  templateUrl: './component-three.component.html',
  styleUrls: ['./component-three.component.scss']
})
export class ComponentThreeComponent implements OnInit {
postArr !: Array<IPost>
  constructor(private service : postservice) { }

  ngOnInit(): void {
    this. postArr = this.service.PostArr
  }

  onRemove(id : string){
    this.service.onremove(id)
  }

  trackbyfun(index : number , post : IPost){
    return post.id
  }

}
