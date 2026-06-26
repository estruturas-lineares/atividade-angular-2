import { Component } from '@angular/core';
import { Card } from '../card/card';
import { Checkout } from '../checkout/checkout';

@Component({
  selector: 'app-home',
  imports: [Card, Checkout],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
