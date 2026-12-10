<a name="top"></a>
## bxscillion
> https://bxscillion.rayhan.nyc

this is the repository for my game, **bxscillion**!

it's basically a knock-off krillion based around my school, the bronx high school of science (NYC). each question is specific to my school, so you might not understand some of these! 

if you don't know what krillion is, (https://krillion.io), it's basically a trivia game where rarer/more niche answers get higher points.

i themed the entire website around google classroom, since that's what my school uses. each point is an assignment, and the rarer the answer, the more assignments your complete (higher points)! 

it's google classroom  ---> **THEMED** <---- so not every button is functional

answers are local, so you can cheat all you want... but that's no fun

> *built in svelte 5/ts/scss
<br /> deployed on cloudflare workers*

how to play:
click on question set 1 under the "Classes" section!

chrome/mobile chrome compatible; other browsers may not have the best experience!

### AI USAGE

minimal AI used! only used for small debugging in the following commit(s) (last updated 12/9/26):

* **(commit 6e70c95):** *fix: auto-focus and answer feedback breaking as a result of use:portal on input el*
    * usage: debugged the $effect() statement at (src/lib/components/set/Input.svelte, lines 39-51)
    * reason: used a portal function (move an element to the document root) to make styling easier, causing the feedback element to disappear. I didn't know that using a portal function would affect the entire #if block statement, and I would have never figured that out (due to the specificity of the problem, and the fact that using portals is bad practice)
