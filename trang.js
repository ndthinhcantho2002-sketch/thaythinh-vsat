(function(){
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
  function ngay(s){var p=s.split('-');return p[2]+'/'+p[1]+'/'+p[0];}
  function bai(t,full){
    var d=el('article','card post');
    var tm=el('time',null,ngay(t.ngay));tm.setAttribute('datetime',t.ngay);d.appendChild(tm);
    var h=el('h3',null,t.tieude);if(t.mau)h.appendChild(el('span','mau','MẪU'));d.appendChild(h);
    if(!full){d.appendChild(el('p',null,t.tomtat||t.noidung||''));
      var m=el('a','more','Đọc tiếp →');m.href='tin-tuc.html';d.appendChild(m);return d;}
    if(t.hinh){var f=el('a','post-img');f.href=t.hinh;f.target='_blank';f.rel='noopener';f.setAttribute('aria-label','Mở ảnh lớn');
      var im=el('img');im.src=t.hinh;im.alt=t.alt||'';im.loading='lazy';f.appendChild(im);d.appendChild(f);}
    (t.khoi||[]).forEach(function(k){
      if(k.p)d.appendChild(el('p',null,k.p));
      else if(k.tieude)d.appendChild(el('h4',null,k.tieude));
      else if(k.ghichu)d.appendChild(el('p','note',k.ghichu));
      else if(k.ul){var u=el('ul');k.ul.forEach(function(x){u.appendChild(el('li',null,x));});d.appendChild(u);}
      else if(k.bang){var w=el('div','tbl-wrap');var tb=el('table');
        k.bang.forEach(function(r,i){var tr=el('tr');r.forEach(function(c){tr.appendChild(el(i?'td':'th',null,c));});tb.appendChild(tr);});
        w.appendChild(tb);d.appendChild(w);}
    });
    if(!t.khoi&&t.noidung)d.appendChild(el('p',null,t.noidung));
    return d;
  }
  function soTai(ma){return taiLieu.filter(function(t){return t.nhom===ma;}).length;}
  var hub=document.getElementById('hub-nhom');
  if(hub){
    nhomTaiLieu.forEach(function(n){
      var k=el('a','card hub-item');k.href='tai-lieu-'+n.ma+'.html';
      var b=el('div');b.appendChild(el('h3',null,n.ten));b.appendChild(el('p',null,n.mota));
      b.appendChild(el('span','count',soTai(n.ma)?soTai(n.ma)+' tài liệu':'Đang cập nhật'));
      k.appendChild(b);k.appendChild(el('span','go','Xem →'));hub.appendChild(k);
    });
  }
  var a=document.getElementById('ds-nhom');
  if(a){
    var ma=a.getAttribute('data-nhom');
    var l=el('div','dl');
    var ds=taiLieu.filter(function(t){return t.nhom===ma;});
    if(!ds.length){l.appendChild(el('p','empty','Thầy đang cập nhật tài liệu cho mục này.'));}
    ds.forEach(function(t){
      var c=el('div','card item');var b=el('div');
      var h=el('h3',null,t.ten);if(t.mau)h.appendChild(el('span','mau','MẪU'));
      b.appendChild(h);b.appendChild(el('p',null,t.mota));c.appendChild(b);
      var k=el('a','btn btn-dl','Tải về (PDF)');
      if(t.file){k.href='tai-lieu/'+t.file;k.setAttribute('download','');}
      else{k.href='#';k.addEventListener('click',function(e){e.preventDefault();});}
      c.appendChild(k);l.appendChild(c);
    });
    a.appendChild(l);
  }
  var b=document.getElementById('ds-tin');
  if(b){if(!tinTuc.length){b.appendChild(el('p','empty','Thầy đang cập nhật tin tức. Em quay lại xem sau nhé.'));}tinTuc.forEach(function(t){b.appendChild(bai(t,true));});}
  var m=document.getElementById('tin-moi');
  if(m&&!tinTuc.length){var sec=m.closest('section');if(sec)sec.style.display='none';}
  if(m){tinTuc.slice(0,2).forEach(function(t){m.appendChild(bai(t));});}
})();
