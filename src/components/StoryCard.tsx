"use client";

import { useRef, useState } from "react";
import { Copy, Download, Smartphone, Share2, X } from "lucide-react";
import { quizEvent } from "@/lib/quiz-events";
import type { Story } from "@/lib/story";
import styles from "./StoryCard.module.css";

export default function StoryCard(data: Story) {
  const {quiz,en}=data;
  const t=(ko:string,english:string)=>en?english:ko;
  const dialog=useRef<HTMLDialogElement>(null);
  const canvas=useRef<HTMLCanvasElement>(null);
  const request=useRef(0);
  const [file,setFile]=useState<File|null>(null);
  const [shareable,enable]=useState(false);
  const [status,say]=useState("");
  const [error,fail]=useState(false);
  const [fallback,setFallback]=useState("");
  // An <img>, unlike a canvas, can be saved with a long press inside in-app browsers.
  const [preview,show]=useState("");
  const event=(name:Parameters<typeof quizEvent>[0])=>quizEvent(name,quiz,en?"en":"ko",undefined,undefined,"story");
  async function open(){
    if(!dialog.current || !canvas.current)return;
    const token=++request.current;
    setFile(null);show("");enable(false);say("");fail(false);setFallback("");
    dialog.current.showModal();
    event("story_open");
    try{
      const {paintStory}=await import("@/lib/story");
      if(!canvas.current||token!==request.current)return;
      const png=await paintStory(canvas.current,data);
      if(token!==request.current)return;
      const f=new File([png],"saju2027-"+quiz+(data.day?"-"+data.day:"")+".png",{type:"image/png"});
      show(canvas.current.toDataURL("image/png"));
      setFile(f);
      enable(!!navigator.canShare?.({files:[f]}));
    }catch{if(token===request.current)fail(true);}
  }
  function save(){
    if(!file)return;
    const url=URL.createObjectURL(file);
    const a=document.createElement("a");
    a.download=file.name;a.href=url;
    document.body.append(a);a.click();a.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),60000);
    say(t("저장이 안 되면 위 이미지를 길게 눌러 저장해 주세요.","Nothing saved? Press and hold the image above to save it."));
    event("story_save");
  }
  async function share(){
    if(!file || !shareable)return;
    try{await navigator.share({files:[file]});event("story_share");}
    catch(e){if((e as Error).name!=="AbortError")say(t("PNG로 저장한 뒤 공유해 주세요.","Save the PNG and share it from your photos."));}
  }
  async function copy(){
    const {storyLink}=await import("@/lib/story");
    const url=storyLink(data,location.origin);
    try{await navigator.clipboard.writeText(url);event("story_link");say(t("링크를 복사했어요. 스토리의 링크 스티커에 붙여 넣으세요.","Link copied. Paste it into a Story link sticker."));}
    catch{setFallback(url);say(t("아래 링크를 직접 복사해 주세요.","Copy the link below."));}
  }
  const heading=t("스토리용 결과 카드","Story card");
  return <div className={styles.wrapper}>
    <button type="button" className={styles.trigger} onClick={open}>
      <Smartphone size={19} aria-hidden/>{t("스토리 카드 만들기","Create a Story card")}<span>9:16</span>
    </button>
    <dialog ref={dialog} aria-label={heading} className={styles.dialog}
      onClose={()=>{request.current++;setFile(null);show("");}}
      onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className={styles.inside}>
        <header><strong>{heading}</strong><button type="button" aria-label={t("닫기","Close")} onClick={()=>dialog.current?.close()}><X size={20}/></button></header>
        <div className={styles.preview}>
          <canvas ref={canvas} width="1080" height="1920" hidden/>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {file&&<img src={preview} width="1080" height="1920" alt={data.title+" · "+data.body}/>}
          {!file&&<span role="status">{error?t("카드를 다시 열어 주세요.","Please reopen the card."):t("카드를 그리고 있어요…","Drawing your card…")}</span>}
        </div>
        <div className={styles.meta}>1080 × 1920 PNG　·　{t("이름·생년월일 미포함","No name or birth date")}</div>
        <div className={styles.actions}>
          <button type="button" disabled={!file} onClick={save}><Download size={17}/>{t("PNG 저장","Save PNG")}</button>
          {shareable&&<button type="button" onClick={share}><Share2 size={17}/>{t("공유","Share")}</button>}
          <button type="button" onClick={copy}><Copy size={16}/>{t("링크 복사","Copy link")}</button>
        </div>
        <div aria-live="polite" className={styles.meta}>{status||t("저장한 이미지를 인스타그램 스토리에 올리고 링크 스티커를 추가해 보세요.","Add the saved image to Instagram Stories and paste your quiz link into a link sticker.")}</div>
        {fallback&&<input readOnly aria-label={t("공유 링크","Quiz link")} value={fallback} onFocus={e=>e.target.select()}/>}
      </div>
    </dialog>
  </div>;
}
