import { Component, OnInit} from '@angular/core';
import { PostsService } from './posts.service';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-posts',
  imports: [
    NgForOf
  ],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css',
})
export class PostsComponent implements OnInit{
  posts: any[] = [];
  constructor(private postsService: PostsService) {}
  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.postsService.getPosts().subscribe(data => this.posts = data);
  }
}
