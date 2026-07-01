import { Component, computed, signal, effect } from '@angular/core';

@Component({
  selector: 'app-hello',
  imports: [],
  templateUrl: './hello.html',
  styleUrl: './hello.scss',
})
export class Hello {
  protected title = "Hello, modern Angular!";
  protected isDisabled = false;
  protected onClick() {
    console.log('Toggle clicked!')
    if (this.isDisabled === false){
      console.log('Button is disabled');
    }else{
      console.log('Button is enabled');
    }
    this.isDisabled = !this.isDisabled;
  }
  protected count = signal(0)
  protected doubleCount = computed( () => this.count() * 2);
  private readonly countLog = effect(()=>{
    console.log(`Count value is: ${this.count()}`)
  })
  // getDoubleCount (){
  //   console.log("Double Count called")
  //   return this.count() *2;
  // }
  protected addOne(){
    this.count.update((value) => value + 1);
  }
  protected subtractOne(){
    this.count.update((value) => value - 1);
  }
  protected resetCounter(){
    this.count.set(0);
  }
}
