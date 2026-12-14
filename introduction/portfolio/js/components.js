// Vue component 1: picture gallery
const PhotoGallery={
  props:['photos'],
  data(){ return {current:0}; },
  methods:{
    show(i){ this.current=(i+this.photos.length)%this.photos.length; }
  },
  template:`
    <div class="panel gallery" @keydown.left="show(current-1)" @keydown.right="show(current+1)">
      <div class="stage">
        <img :src="photos[current].src" :alt="photos[current].title">
        <button type="button" class="prev" aria-label="Previous photo" @click="show(current-1)">‹</button>
        <button type="button" class="next" aria-label="Next photo" @click="show(current+1)">›</button>
      </div>
      <p class="caption">{{ photos[current].title }} ({{ current+1 }} / {{ photos.length }})</p>
      <div class="thumbs">
        <button type="button" v-for="(p,i) in photos" :key="p.src" :class="{on:i===current}" :aria-label="p.title" @click="show(i)">
          <img :src="p.src" alt="">
        </button>
      </div>
    </div>`
};

Vue.createApp({
  components:{PhotoGallery},
  data(){ return {photos:[
    {src:'images/profile.jpg',title:'Sunset view'},
    {src:'images/cycling.jpg',title:'Cycling ride with Mayon'},
    {src:'images/moto.jpg',title:'Me and the motorcycle'},
    {src:'images/bikes.jpg',title:'Motorcycle lineup'},
    {src:'images/rethrift.jpg',title:'RE-THRIFT UI/UX project'},
    {src:'images/fsm.jpg',title:'Field Service Manager project'}
  ]}; },
  template:'<photo-gallery :photos="photos"></photo-gallery>'
}).mount('#galleryApp');

// Vue component 2: survey / comment form
const GuestbookForm={
  emits:['post'],
  data(){ return {nick:'',message:'',rating:5}; },
  methods:{
    submit(){
      if(!this.nick.trim()||!this.message.trim()){ toast('Fill in your nickname and comment'); return; }
      this.$emit('post',{n:this.nick.trim(),m:this.message.trim(),r:this.rating});
      this.nick=''; this.message=''; this.rating=5;
    }
  },
  template:`
    <form class="panel" @submit.prevent="submit">
      <h3>Sign the crew wall</h3>
      <p style="color:var(--mute);font-size:12px">Drop your nickname, rate your Wanted Level and leave a comment for Zhen &amp; Krissh.</p>
      <label for="nick">Nickname / alias *</label>
      <input type="text" id="nick" v-model="nick" maxlength="30" required placeholder="e.g. APC_Blockmate">
      <fieldset>
        <legend>5-star wanted rating</legend>
        <div class="rate">
          <button type="button" v-for="i in 5" :key="i" :class="{on:i<=rating}" :aria-label="i+' stars'" :aria-pressed="i<=rating" @click="rating=i">★</button>
        </div>
      </fieldset>
      <label for="msg">Comment / shoutout *</label>
      <textarea id="msg" v-model="message" rows="3" maxlength="240" required placeholder="Solid portfolio Zhen! Ride safe."></textarea>
      <small style="text-align:right;color:var(--mute)">{{ message.length }}/240</small>
      <button class="btn green wide">Post to crew wall</button>
    </form>`
};

// Vue component 3: one comment card
const GuestbookEntry={
  props:['entry'],
  template:`
    <div class="panel entry">
      <div class="row"><b>{{ entry.n }}<template v-if="entry.sample"> (sample)</template></b><span class="stars">{{ '★'.repeat(entry.r) }}</span></div>
      <p>{{ entry.m }}</p>
    </div>`
};

Vue.createApp({
  components:{GuestbookForm,GuestbookEntry},
  data(){
    let saved=[];
    try{ saved=JSON.parse(localStorage.getItem('crewWall'))||[]; }catch(e){}
    return {saved,samples:[
      {n:'Sample_Teammate',r:5,m:'Sample comment: Solid teamwork sa Field Service Manager App!',sample:true},
      {n:'Sample_Rider',r:5,m:'Sample comment: Angas ng theme mo! Kita-kits sa next ride.',sample:true}
    ]};
  },
  methods:{
    add(entry){
      this.saved.unshift(entry);
      try{ localStorage.setItem('crewWall',JSON.stringify(this.saved.slice(0,30))); }catch(e){}
      toast('Posted to the crew wall');
    }
  },
  template:`
    <div class="head">
      <div><div class="eyebrow g">Crew wall // Public logs</div><h2>Leave your mark // Guestbook</h2></div>
      <span class="tag g">{{ saved.length }} {{ saved.length===1 ? 'entry' : 'entries' }}</span>
    </div>
    <div class="two gb">
      <guestbook-form @post="add"></guestbook-form>
      <div style="min-width:0">
        <div class="panel row" style="padding:8px 14px;margin-bottom:10px;font:700 10px var(--mono)"><span>RECENT VISITORS // CREW FEED</span><span style="color:var(--mute)">SAVED IN THIS BROWSER</span></div>
        <div id="feed">
          <guestbook-entry v-for="(e,i) in [...saved,...samples]" :key="i" :entry="e"></guestbook-entry>
        </div>
      </div>
    </div>`
}).mount('#guestbook');
