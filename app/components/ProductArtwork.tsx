import type { Product } from "../data/products";

const palettes = {
  sail: ["#c5d9d2", "#22635d", "#123e3a", "#77aaa0"],
  pack: ["#e4d4b7", "#a47a49", "#60462e", "#d1ad75"],
  lamp: ["#e9c6ae", "#bf663b", "#653b2b", "#edb66e"],
  flask: ["#c5d9e2", "#487d94", "#254c63", "#91b7c6"],
  cap: ["#e5c9b9", "#b76b50", "#714332", "#d99371"],
  tote: ["#dedbc8", "#b8a77c", "#65583d", "#d8c99f"],
};

export function ProductArtwork({ product }: { product: Product }) {
  const [bg, mid, dark, light] = palettes[product.artwork];
  return (
    <svg className="product-art" viewBox="0 0 360 240" role="img" aria-label={product.name + " illustration"}>
      <rect width="360" height="240" fill={bg} />
      <g stroke={dark} opacity=".14" fill="none">
        <circle cx="180" cy="116" r="88" /><circle cx="180" cy="116" r="101" />
        <path d="M0 185H360 M0 195H360 M0 205H360 M36 0V240 M324 0V240" />
      </g>
      <ellipse cx="180" cy="204" rx="88" ry="10" fill={dark} opacity=".16" />
      <g stroke={dark} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        {product.artwork === "sail" && <>
          <path d="M110 104 Q113 83 135 79 L222 76 Q245 80 252 104 L255 171 Q251 191 231 194 L119 190 Q103 183 104 164Z" fill={mid}/>
          <path d="M113 105 Q178 94 248 104 L246 119 Q174 109 108 123Z" fill={light}/>
          <path d="M131 80 L131 70 Q176 58 224 69 L225 78 M129 122 L126 178 M230 119 L235 182" fill="none"/>
          <path d="M145 128 L145 169 M215 124 L217 172" stroke={light} strokeWidth="8"/>
          <rect x="139" y="139" width="13" height="13" rx="2" fill={dark}/><rect x="210" y="138" width="13" height="13" rx="2" fill={dark}/>
          <path d="M159 180 Q183 174 205 180" fill="none"/>
        </>}
        {product.artwork === "pack" && <>
          <path d="M155 62 Q154 40 180 40 Q206 40 206 62" fill="none" strokeWidth="8"/>
          <path d="M123 82 Q124 60 150 58 L210 58 Q238 61 240 89 L245 171 Q245 193 223 196 L135 196 Q112 193 115 173Z" fill={mid}/>
          <path d="M124 98 Q180 83 237 98 M128 105 L123 173 M230 105 L237 172" fill="none"/>
          <path d="M137 132 Q181 121 224 132 L226 174 Q183 186 135 173Z" fill={light}/>
          <path d="M141 139 Q184 130 220 139 M150 66 L148 88 M211 66 L214 88" fill="none"/>
          <rect x="171" y="101" width="19" height="12" rx="2" fill={dark}/>
        </>}
        {product.artwork === "lamp" && <>
          <path d="M143 81 Q137 40 180 35 Q223 40 217 81" fill="none" strokeWidth="6"/>
          <path d="M147 80 L213 80 L224 96 L136 96Z" fill={mid}/>
          <path d="M146 98 L139 163 Q180 178 221 163 L214 98Z" fill={light}/>
          <path d="M159 101 L155 164 M202 101 L206 164" fill="none"/>
          <path d="M172 155 Q158 140 180 117 Q197 139 188 155Z" fill="#fff0b7"/>
          <path d="M141 163 Q180 174 219 163 L226 187 Q179 201 134 187Z" fill={mid}/>
          <path d="M140 181 Q180 191 220 181" fill="none"/>
        </>}
        {product.artwork === "flask" && <>
          <path d="M157 72 L202 72 L207 91 Q219 98 219 114 L219 177 Q218 194 202 196 L157 196 Q141 194 141 178 L141 114 Q141 98 153 91Z" fill={mid}/>
          <rect x="151" y="53" width="57" height="23" rx="6" fill={dark}/>
          <path d="M157 59H202 M149 107 Q180 99 211 107 M149 178 Q180 187 211 178" fill="none"/>
          <path d="M155 117 V165" stroke={light} strokeWidth="7"/>
          <path d="M169 132 Q179 121 190 132 Q180 145 169 132Z" fill={light}/>
        </>}
        {product.artwork === "cap" && <>
          <path d="M105 144 Q108 86 157 73 Q213 61 243 118 L250 144 Q190 169 105 144Z" fill={mid}/>
          <path d="M157 73 Q134 101 139 151 M157 73 Q198 91 207 153" fill="none"/>
          <path d="M111 143 Q158 153 202 151 Q239 137 251 143 Q276 147 285 159 Q255 184 204 183 Q151 177 111 143Z" fill={light}/>
          <path d="M140 156 Q208 180 273 158" fill="none" strokeWidth="2"/>
          <ellipse cx="158" cy="73" rx="7" ry="4" fill={dark}/>
        </>}
        {product.artwork === "tote" && <>
          <path d="M143 101 L145 66 Q147 41 169 43 Q192 44 194 68 L196 100 M169 100 L173 66 Q176 43 197 46 Q219 49 218 73 L216 103" fill="none" strokeWidth="7"/>
          <path d="M113 95 Q180 105 244 95 L231 184 Q180 202 126 185Z" fill={light}/>
          <path d="M117 103 Q180 114 240 104 M142 105 L149 153 M217 106 L211 153 M129 177 Q180 192 229 177" fill="none"/>
          <path d="M164 134 H196 V156 H164Z" fill={mid}/>
        </>}
      </g>
    </svg>
  );
}
