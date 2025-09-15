import { createAsync, useSubmission } from "@solidjs/router";
import { createEffect, onMount, Show } from "solid-js";
import { time } from "~/utils/logTime";
import {
  lettersQuery,
  numbersQuery,
  addLetterAction,
  addNumberAction,
} from "../lib/api";
import { logTime } from "~/utils/logTime";
import { addSpecialCharAction, specialCharsQuery } from "~/lib/apiSpecial";
import { isServer } from "solid-js/web";

const log = console.log;

const subLetters = useSubmission(addLetterAction);

export default function Home() {
  log("- Home: isServer", { isServer, time: time() });
  const numbers = createAsync(() => numbersQuery(), { deferStream: true });
  const letters = createAsync(() => lettersQuery(), { deferStream: true });
  const specialChars = createAsync(() => specialCharsQuery(), {
    deferStream: true,
  });
  // const specialChars = createAsync(
  //   (() => {
  //     console.log("- specialChars");
  //     return () => specialCharsQuery();
  //   })()
  // );

  // const subNumbers = useSubmission(addNumberAction);
  
  // const subSpecial = useSubmission(addSpecialCharAction);

  onMount(() => log("- onMount: isServer", { isServer, time: time() }));

  // createEffect(() => {
  //   log("subNumbers.pending", subNumbers.pending);
  //   log("subNumbers.result", subNumbers.result); //* string || undefined
  //   log("subNumbers.input", subNumbers.input?.[0].get("item"));
  //   log("subNumbers.input", subNumbers.input)
  //   log("subNumbers.error", subNumbers.error?.message)
  // });

  createEffect(() => {
    log("subLetters.pending", subLetters.pending);
    // log("subLetters.result", subLetters.result); //* string || undefined
    // log("subLetters.input", subLetters.input);
    // log("subLetters.input", subLetters.input?.[0].get("letter"));
    // log("subLetters.input", subLetters.input?.[0].get("word"));
    // log("subLetters.error", subLetters.error?.message);
  });

  return (
    <main>
      <h1>Home</h1>
      <h2>Special Characters</h2>
      <form action={addSpecialCharAction} method="post">
        <input id="item" name="item" value="" />
        <input type="submit" value="submit" />
      </form>
      {/* <Show when={specialChars()}>
        <p>special chars: {specialChars().toString()}</p>
      </Show> */}

      <h2>Numbers</h2>
      {/* <h1>input {subNumbers.input?.[0]}</h1> */}
      <form action={addNumberAction} method="post">
        <input id="item" name="item" value="" />
        <input type="submit" value="submit" />
      </form>
      <Show when={numbers()}>
        <p>numbers: {numbers().toString()}</p>
      </Show>

      <h2>Letters</h2>
      <form action={addLetterAction} method="post">
        <input id="letter" name="letter" value="" />
        <input id="word" name="word" value="" />
        <input type="submit" value="submit" />
      </form>
      <Show when={letters()}>
        {/* <For each={letters()}>{(l) => console.log("letter", l.letter)}</For> */}
        <ul>
          {/* <For each={letters()}>{(l) => <li>{l.letter}</li>}</For> */}
          <For each={letters()}>{(l) => <Letter letter={l} sub={subLetters} />}</For>
          {/* {subLetters.pending ? <li class="pending-data">{subLetters.input?.[0].get("letter")}</li> : null} */}
          {/* {subLetters.pending ? <Letter sub={subLetters} pending={true} /> : null} */}
        </ul>
      </Show>
    </main>
  );
}


function Letter(props) {
  console.log("Letter: props.pending:", props?.sub.pending);
  // if (props.pending) {
  //   console.log("pending");
  // } else {
  //   console.log("NOT pending");
  // }
  const letter = props.sub.pending
    ? props.sub.input?.[0].get("letter")
    : props.letter.letter;
  const word = props.sub.pending
    ? props.sub.input?.[0].get("word")
    : props.letter.word;
  return (
    <li class={props.pending ? "pending-data" : ""}>
      {letter}, {word}
    </li>
  );
}


//! In this version I was passing a pending prop
//! but that information is alread in the submission
//! in props.
// function Letter(props) {
//   console.log("props", props);
//   // if (props.pending) {
//   //   console.log("pending");
//   // } else {
//   //   console.log("NOT pending");
//   // }
//   const letter = props.pending
//     ? props.sub.input?.[0].get("letter")
//     : props.letter.letter;
//   const word = props.pending
//     ? props.sub.input?.[0].get("word")
//     : props.letter.word;
//   return (
//     <li class={props.pending ? "pending-data" : ""}>
//       {letter}, {word}
//     </li>
//   );
// }

// {l => `{letter: ${l.letter}, word: ${l.word}}`}
/*
<ul>
  <For each={letters()}>
    {{<li>{(l) => l}</li>}}
    {<li>{(l) => `{letter: ${l.letter}, word: ${l.word}}`}</li>}
    {{<li>{(l) => `{letter: ${l}, word: ${l}`}</li>}}
  </For>
</ul>
*/
