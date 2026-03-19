import {
  trigger,
  transition,
  style,
  animate,
  query,
  group
} from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [

  transition('* <=> *', [

    /* initial state */
    query(':enter, :leave', [
      style({
        position: 'fixed',
        width: '100%'
      })
    ], { optional: true }),

    group([

      /* leave animation */
      query(':leave', [
        animate('250ms ease',
          style({
            opacity: 0,
            transform: 'translateY(-10px)'
          })
        )
      ], { optional: true }),

      /* enter animation */
      query(':enter', [
        style({
          opacity: 0,
          transform: 'translateY(10px)'
        }),
        animate('300ms ease',
          style({
            opacity: 1,
            transform: 'translateY(0)'
          })
        )
      ], { optional: true })

    ])

  ])

]);