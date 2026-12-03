import pathlib

OUT = pathlib.Path(__file__).parent
BLUE = "#1652F0"; DARK = "#0B1B3F"; TINT = "#EEF3FF"; MUTED = "#5B6B8C"
TOTAL = 6

CSS = f"""
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:1350px;background:#fff;font-family:'Inter',sans-serif;color:{DARK};
 position:relative;overflow:hidden}}
.wrap{{position:absolute;inset:0;padding:96px 90px;display:flex;flex-direction:column}}
.top{{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:26px;
 color:{MUTED};letter-spacing:2px;text-transform:uppercase}}
.top .tag{{color:{BLUE}}}
.dot{{display:inline-block;width:14px;height:14px;border-radius:50%;background:{BLUE};margin-right:14px;vertical-align:middle}}
.bottom{{position:absolute;left:90px;right:90px;bottom:80px;display:flex;justify-content:space-between;align-items:center}}
.bars{{display:flex;gap:10px}} .bars i{{width:34px;height:8px;border-radius:4px;background:#D9E2F7}}
.bars i.on{{background:{BLUE};width:64px}}
.next{{font-size:26px;font-weight:600;color:{BLUE};display:flex;align-items:center;gap:12px}}
.next b{{width:56px;height:56px;border-radius:50%;background:{BLUE};color:#fff;display:flex;
 align-items:center;justify-content:center;font-size:30px}}
.corner{{position:absolute;right:-160px;top:-160px;width:440px;height:440px;border-radius:50%;background:{TINT}}}
.num{{font-family:'Inter Display','Inter';font-weight:800;font-size:200px;line-height:1;color:{BLUE};letter-spacing:-6px}}
h1{{font-family:'Inter Display','Inter';font-weight:800;font-size:86px;line-height:1.05;letter-spacing:-2px}}
h2{{font-family:'Inter Display','Inter';font-weight:800;font-size:68px;line-height:1.1;letter-spacing:-1.5px}}
p{{font-size:38px;line-height:1.45;color:#2A3A5E}}
.blue{{color:{BLUE}}}
.sol{{margin-top:auto;margin-bottom:120px;background:{TINT};border-left:10px solid {BLUE};border-radius:24px;padding:44px 48px}}
.sol .lbl{{font-size:26px;font-weight:700;letter-spacing:3px;color:{BLUE};text-transform:uppercase;margin-bottom:16px;
 display:flex;align-items:center;gap:12px}}
.sol .lbl svg{{width:34px;height:34px}}
.sol p{{font-size:36px;color:{DARK};font-weight:500}}
.chain{{display:flex;align-items:center;gap:10px;margin:40px 0 0;flex-wrap:nowrap}}
.chip{{background:#fff;border:3px solid {BLUE};color:{BLUE};font-weight:700;font-size:28px;padding:16px 22px;border-radius:999px;white-space:nowrap}}
.chip.fill{{background:{BLUE};color:#fff}}
.arr{{color:{BLUE};font-size:32px;font-weight:700}}
"""
CHECK = f'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="{BLUE}"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def frame(i, body, last=False):
    bars = "".join(f'<i class="{"on" if k==i else ""}"></i>' for k in range(1, TOTAL+1))
    nxt = "" if last else '<div class="next">Keyingisi <b>→</b></div>'
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div class="corner"></div>
<div class="wrap">
 <div class="top"><span><span class="dot"></span><span class="tag">Target</span></span><span>{i:02d} / {TOTAL:02d}</span></div>
 {body}
</div>
<div class="bottom"><div class="bars">{bars}</div>{nxt}</div>
</body></html>"""

def group(n, title, text, sol, extra=""):
    return f"""
 <div style="margin-top:90px" class="num">{n}</div>
 <h2 style="margin-top:36px">“{title}”</h2>
 <p style="margin-top:36px">{text}</p>
 {extra}
 <div class="sol"><div class="lbl">{CHECK}Yechim</div><p>{sol}</p></div>"""

slides = [
 f"""
 <div style="margin-top:150px;font-size:34px;font-weight:600;color:{MUTED}">Tadbirkorlar uchun</div>
 <h1 style="margin-top:28px;font-size:112px">Target haqida<br><span class="blue">3 xil xulosa</span></h1>
 <div style="margin-top:56px;width:120px;height:10px;border-radius:5px;background:{BLUE}"></div>
 <p style="margin-top:56px;font-size:42px">Bir tadbirkor <b>“Target zo’r!”</b> deydi,<br>boshqasi <b>“Pulim kuydi”</b>. Nega?</p>
 <div style="margin-top:auto;margin-bottom:130px;display:inline-flex;align-self:flex-start;background:{BLUE};color:#fff;
   font-weight:700;font-size:40px;padding:26px 44px;border-radius:999px">Siz qaysi birisiz?</div>""",
 group("01","Target menga foyda berdi",
  "Zo’r! Lekin bitta yaxshi kreativ <b>abadiy ishlamaydi</b>.",
  "Har oy yangi offer va kreativ test qiling, byudjetni natijaga qarab asta oshiring."),
 group("02","Targetdan ko’nglim qolgan",
  "Pul ketdi, sotuv bo’lmadi. Sabab faqat reklamada emas — <b>offerda, narxda</b> yoki arizaga <b>kech javob berishda</b> ham bo’lishi mumkin.",
  "Zanjirni tekshiring va qayerda uzilganini toping.",
  extra='<div class="chain"><span class="chip">Reklama</span><span class="arr">→</span><span class="chip">Ariza</span><span class="arr">→</span><span class="chip">Qo’ng’iroq</span><span class="arr">→</span><span class="chip fill">Sotuv</span></div>'),
 group("03","Targetga ishonmayman",
  "Sinab ko’rmagansiz yoki birovdan yomon gap eshitgansiz. <b>Ehtiyotkorlik tabiiy.</b>",
  "Yo’qotsangiz ham ko’tara oladigan kichik byudjet bilan test qiling. Maqsad va o’lchovni oldindan belgilang."),
 f"""
 <h1 style="margin-top:130px">Target —<br><span class="blue">sehrli tayoqcha emas.</span></h1>
 <p style="margin-top:44px">U quyidagilar bilan <b>birga</b> ishlaydi:</p>
 <div style="margin-top:50px;display:flex;flex-direction:column;gap:26px">
  {''.join(f'<div style="display:flex;align-items:center;gap:30px;background:{TINT};border-radius:24px;padding:34px 40px"><span style="width:72px;height:72px;border-radius:50%;background:{BLUE};color:#fff;font-weight:800;font-size:34px;display:flex;align-items:center;justify-content:center">{k}</span><span style="font-size:44px;font-weight:700">{t}</span></div>' for k,t in [(1,"Yaxshi mahsulot"),(2,"Kuchli offer"),(3,"Tez sotuv")])}
 </div>""",
 None,
]
# CTA slide (blue accent heavy, still white bg)
circles = "".join(f'<div style="width:220px;height:220px;border-radius:50%;border:8px solid {BLUE};display:flex;align-items:center;justify-content:center;font-family:\'Inter Display\';font-weight:800;font-size:120px;color:{BLUE}">{k}</div>' for k in (1,2,3))
slides[5] = f"""
 <h1 style="margin-top:140px;text-align:center">Siz qaysi<br><span class="blue">guruhdasiz?</span></h1>
 <div style="margin-top:80px;display:flex;justify-content:center;gap:50px">{circles}</div>
 <p style="margin-top:80px;text-align:center;font-size:40px">Izohga <b>1, 2 yoki 3</b> deb yozing —<br>holatingizga qarab maslahat beraman.</p>"""
# insert a recap slide before CTA? keep 7 total: add summary of chain? Instead TOTAL=6


for i, body in enumerate(slides, 1):
    (OUT/f"slide-{i}.html").write_text(frame(i, body, last=(i==TOTAL)), encoding="utf-8")
