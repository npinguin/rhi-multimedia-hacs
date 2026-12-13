/* Robotix Home Intelligence Multimedia UX v0.1.31; canonical RHI UX Core 1.6.4 */
(()=>{
'use strict';
const RHI_MM_CORE_CSS=":host,.rhi-ux-root{\n  --rhi-color-primary:#1467F5;\n  --rhi-color-primary-soft:#EAF3FF;\n  --rhi-color-text:#0F172A;\n  --rhi-color-muted:#64748B;\n  --rhi-color-muted-soft:#758399;\n  --rhi-color-line:#DCE5EF;\n  --rhi-color-line-soft:#EAF0F6;\n  --rhi-color-surface:#FFFFFF;\n  --rhi-color-surface-soft:#F8FAFC;\n  --rhi-color-ok:#22C55E;\n  --rhi-color-attention:#F59E0B;\n  --rhi-color-error:#B42318;\n  --rhi-color-unknown:#94A3B8;\n\n  --rhi-font-family:var(--ha-font-family-body,Roboto,Noto,sans-serif);\n  --rhi-font-family-mono:var(--ha-font-family-code,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace);\n  --rhi-font-display:clamp(29px,2.55vw,42px);\n  --rhi-font-section:clamp(18px,1.4vw,22px);\n  --rhi-font-card:15px;\n  --rhi-font-body:12.5px;\n  --rhi-font-small:11px;\n  --rhi-font-label:10.5px;\n  --rhi-font-value:13px;\n  --rhi-font-diagnostic:10px;\n  --rhi-weight-regular:400;\n  --rhi-weight-medium:500;\n  --rhi-weight-strong:600;\n  --rhi-line-height-tight:1.15;\n  --rhi-line-height-body:1.42;\n\n  --rhi-space-1:4px;\n  --rhi-space-2:7px;\n  --rhi-space-3:10px;\n  --rhi-space-4:14px;\n  --rhi-space-5:18px;\n  --rhi-space-6:24px;\n  --rhi-radius-sm:9px;\n  --rhi-radius-md:12px;\n  --rhi-radius-lg:16px;\n  --rhi-radius-xl:20px;\n  --rhi-shadow-sm:0 4px 14px rgba(21,61,115,.025);\n  --rhi-shadow-md:0 7px 20px rgba(15,35,80,.035);\n  --rhi-page-max:1640px;\n  --rhi-page-pad-x:24px;\n  --rhi-page-pad-y:14px;\n  --rhi-control-h:38px;\n  --rhi-icon-action:18px;\n  --rhi-icon-status:24px;\n  --rhi-break-phone:430px;\n  --rhi-break-tablet:760px;\n  --rhi-break-desktop:1024px;\n  --rhi-domain-accent:var(--rhi-color-primary);\n\n  color:var(--rhi-color-text);\n  font-family:var(--rhi-font-family);\n  font-size:var(--rhi-font-body);\n  font-weight:var(--rhi-weight-regular);\n  line-height:var(--rhi-line-height-body);\n}\n\n.rhiUxDomainShell{\n  --rhi-nav-active-bg:var(--rhi-color-primary-soft);\n  --rhi-nav-active-border:#CFDEF1;\n  --rhi-nav-active-text:#0F4CA4;\n  position:relative;display:grid;grid-template-columns:minmax(0,1fr) clamp(190px,23%,280px);\n  width:100%;margin:0 0 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-xl);\n  background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(249,251,254,.91));box-shadow:var(--rhi-shadow-md);overflow:hidden;\n}\n.rhiUxProductArea{min-width:0;overflow:hidden}\n.rhiUxDomainShellTop{min-height:68px;display:grid;grid-template-columns:minmax(168px,.52fr) minmax(0,1.48fr);align-items:center;gap:14px;padding:10px 22px 9px}\n.rhiUxDomainIdentity{display:grid;align-content:center;gap:2px;min-width:0;min-height:48px;padding:2px 0 0 4px}\n.rhiUxDomainIdentity span{font-size:13px;line-height:1.15;font-weight:var(--rhi-weight-regular);color:#58708F;white-space:nowrap}\n.rhiUxDomainIdentity strong{font-size:21px;line-height:1.03;letter-spacing:.045em;font-weight:var(--rhi-weight-strong);color:#0B467F;white-space:nowrap}\n.rhiUxModuleTabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;min-width:0}\n.rhiUxModuleTab,.rhiUxDomainTab{appearance:none;border:0;background:transparent;font:inherit;color:#53647D;cursor:pointer;white-space:nowrap}\n.rhiUxModuleTab{min-height:40px;border-radius:12px;padding:8px;font-size:12px;font-weight:var(--rhi-weight-medium)}\n.rhiUxModuleTab.active{background:var(--rhi-nav-active-bg);color:var(--rhi-nav-active-text);box-shadow:inset 0 0 0 1px var(--rhi-nav-active-border),0 6px 16px rgba(15,23,42,.035)}\n.rhiUxDomainShellBottom{padding:5px 22px 7px;border-top:1px solid var(--rhi-color-line-soft);background:rgba(255,255,255,.52);min-height:46px;box-sizing:border-box}\n.rhiUxDomainTabs{display:flex;align-items:center;gap:10px;min-height:34px;overflow-x:auto;scrollbar-width:none}\n.rhiUxDomainTabs::-webkit-scrollbar{display:none}\n.rhiUxDomainTab{flex:0 0 auto;min-height:34px;border-radius:11px;padding:7px 12px;font-size:11.5px;font-weight:var(--rhi-weight-medium);color:#5F6D80}\n.rhiUxDomainTab.active{background:var(--rhi-nav-active-bg);color:var(--rhi-nav-active-text);box-shadow:inset 0 0 0 1px var(--rhi-nav-active-border)}\n.rhiUxCompanyBrand{min-width:0;border-left:1px solid var(--rhi-color-line-soft);display:grid;place-items:center;padding:10px 16px;background:linear-gradient(180deg,rgba(252,254,255,.78),rgba(247,250,253,.58))}\n.rhiUxCompanyLogo{display:block;width:min(100%,250px);max-height:116px;line-height:0;overflow:hidden}\n.rhiUxCompanyLogo svg{display:block;width:100%;height:auto;max-height:116px;object-fit:contain;object-position:center}\n\n/* Canonical page stack: visual order is invariant across domains. */\n.rhiUxPageStack{display:flex;flex-direction:column}\n.rhiUxPageStack>.rhiUxPageHero{order:1}\n.rhiUxPageStack>.rhiUxStatusGrid{order:2}\n.rhiUxPageStack>.rhiUxQuickActionBar{order:3}\n\n/* Canonical page hero: image is one background layer, never a split side panel. */\n.rhiUxPageHero{\n  position:relative;display:block;height:146px;min-height:146px;overflow:hidden;\n  border:0;border-radius:var(--rhi-radius-lg);background:#fff;box-shadow:none;margin:0;\n}\n.rhiUxPageHeroCopy{\n  position:relative;z-index:4;width:min(48%,650px);max-width:none;padding:20px 18px 18px 22px;box-sizing:border-box;\n}\n.rhiUxPageHeroCopy>small{display:none}\n.rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{\n  margin:4px 0 8px;font-size:var(--rhi-font-display);line-height:1.02;letter-spacing:-.038em;\n  color:#0B1739;font-weight:var(--rhi-weight-strong);\n}\n.rhiUxPageHeroCopy p{\n  margin:0;max-width:520px;font-size:clamp(12.5px,1.05vw,15px);line-height:var(--rhi-line-height-body);\n  color:#536781;font-weight:var(--rhi-weight-regular);\n}\n.rhiUxPageHeroArt{position:absolute;z-index:1;inset:0 0 0 28%;display:block;overflow:hidden;pointer-events:none}\n.rhiUxPageHeroArt:before{\n  content:\"\";display:block;position:absolute;z-index:2;inset:0;\n  background:linear-gradient(90deg,#fff 0%,rgba(255,255,255,.95) 8%,rgba(255,255,255,.62) 19%,rgba(255,255,255,.10) 38%,rgba(255,255,255,0) 57%);\n}\n.rhiUxPageHeroArt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 52%;transform:none}\n\n/* One canonical page status layer. */\n.rhiUxStatusGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:7px 0 0;padding:0;border:0;background:transparent;box-shadow:none}\n.rhiUxStatusItem{\n  min-width:0;min-height:68px;display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;\n  padding:10px 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:#fff;box-shadow:var(--rhi-shadow-md);\n}\n.rhiUxStatusIcon{width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;background:#F0F5FC;color:#355D96;font-size:18px}\n.rhiUxStatusIcon ha-icon{--mdc-icon-size:var(--rhi-icon-status)}\n.rhiUxStatusCopy{min-width:0;display:block}\n.rhiUxStatusCopy small{display:block;margin:0 0 2px;color:#476487;font-size:var(--rhi-font-label);font-weight:var(--rhi-weight-medium);line-height:1.2}\n.rhiUxStatusCopy b{display:block;margin:0 0 2px;color:var(--rhi-color-text);font-size:clamp(14px,1.12vw,17px);font-weight:var(--rhi-weight-strong);line-height:1.12;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rhiUxStatusCopy em{display:block;margin-top:2px;color:var(--rhi-color-muted);font-size:var(--rhi-font-small);font-style:normal;font-weight:var(--rhi-weight-regular);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n/* Canonical page-level quick actions. */\n.rhiUxQuickActionBar,.rhiEnergyQuickActions,.rhi-top-actions{\n  min-height:48px;padding:5px 8px;margin:7px 0 0;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);\n  background:#fff;box-shadow:var(--rhi-shadow-sm);display:flex;align-items:center;gap:7px;flex-wrap:wrap;\n}\n.rhiUxQuickActionBar>small,.rhiEnergyQuickActions>small,.rhi-top-actions-title{\n  font-size:var(--rhi-font-label);letter-spacing:.10em;text-transform:uppercase;color:#476487;\n  font-weight:var(--rhi-weight-medium);margin-right:2px;white-space:nowrap;\n}\n.rhiUxQuickActions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0}\n.rhiUxQuickAction,.rhiUxQuickActionBar button,.rhiEnergyQuickActions .hiAction,.rhi-top-action{\n  height:36px;min-height:36px;border:1px solid #D6E0EB;border-radius:9px;background:#fff;color:#125DB7;\n  box-shadow:none;font:inherit;font-size:11.5px;font-weight:var(--rhi-weight-medium);padding:0 12px;\n  display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;white-space:nowrap;\n}\n.rhiUxQuickAction.primary,.rhiUxQuickActionBar button:first-of-type,.rhiEnergyQuickActions .hiAction:first-of-type,.rhi-top-action.primary{\n  background:var(--rhi-color-primary);border-color:var(--rhi-color-primary);color:#fff;\n}\n.rhiUxQuickAction:disabled,.rhiEnergyQuickActions .hiAction:disabled,.rhi-top-action:disabled{opacity:.46}\n\n/* Canonical body grammar. */\n.rhiUxDomainBody{font-family:var(--rhi-font-family);color:var(--rhi-color-text);font-size:var(--rhi-font-body);line-height:var(--rhi-line-height-body)}\n.rhiUxDomainBody button,.rhiUxDomainBody select,.rhiUxDomainBody input,.rhiUxDomainBody textarea{font-family:inherit}\n.rhiUxPanel,.rhiUxDomainBody .panel,.rhiUxDomainBody .info,.rhiUxDomainBody .summary,.rhiUxDomainBody .ov-panel{\n  border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface);box-shadow:var(--rhi-shadow-sm);\n}\n.rhiUxPanel{padding:14px 16px}\n.rhiUxDomainBody .panel h2,.rhiUxDomainBody .info h2,.rhiUxDomainBody .summary h2,.rhiUxDomainBody .ov-panel h2{\n  font-size:var(--rhi-font-section);font-weight:var(--rhi-weight-strong);line-height:var(--rhi-line-height-tight);letter-spacing:-.02em;color:var(--rhi-color-text);\n}\n.rhiUxDomainBody .panel h3,.rhiUxDomainBody .info h3,.rhiUxDomainBody .summary h3,.rhiUxDomainBody .ov-panel h3{\n  font-size:var(--rhi-font-card);font-weight:var(--rhi-weight-strong);line-height:1.2;color:var(--rhi-color-text);\n}\n.rhiUxDomainBody .panel p,.rhiUxDomainBody .info p,.rhiUxDomainBody .summary p,.rhiUxDomainBody .ov-panel p{\n  font-size:var(--rhi-font-body);font-weight:var(--rhi-weight-regular);line-height:var(--rhi-line-height-body);color:var(--rhi-color-muted);\n}\n.rhiUxDataList{display:grid;gap:6px}\n.rhiUxDataRow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:9px 10px;border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface-soft)}\n.rhiUxState{display:grid;gap:4px;padding:14px 16px;border:1px dashed var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface-soft);color:var(--rhi-color-muted)}\n.rhiUxState b{color:var(--rhi-color-text);font-size:13px}\n.rhiUxState[data-state=\"attention\"]{border-color:#F6D48C;background:#FFFBEB}\n.rhiUxState[data-state=\"error\"]{border-color:#F1B8B4;background:#FFF7F7}\n.rhiUxConclusion{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;margin:8px 0 0;padding:10px 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:linear-gradient(135deg,rgba(255,255,255,.98),rgba(247,250,252,.96))}\n.rhiUxConclusion small{font-size:var(--rhi-font-label);letter-spacing:.1em;text-transform:uppercase;color:var(--rhi-color-muted)}\n.rhiUxConclusion h2{font-size:var(--rhi-font-card);line-height:1.2;margin:1px 0 2px}\n.rhiUxConclusion p{font-size:var(--rhi-font-small);line-height:1.3;margin:0;color:var(--rhi-color-muted)}\n.rhiUxTechnicalFooter{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 9px;margin:6px 0 0;padding:3px 2px 0;border-top:1px solid rgba(148,163,184,.20);color:#94A3B8;font-size:9px;line-height:1.2}\n.rhiUxTechnicalFooter span+span:before{content:\"·\";margin-right:9px;color:#CBD5E1}\n.rhiUxTechnicalFooter [data-severity=\"warning\"]{color:#B7791F;font-weight:var(--rhi-weight-strong)}\n.rhiUxTechnicalFooter [data-severity=\"error\"]{color:var(--rhi-color-error);font-weight:var(--rhi-weight-strong)}\n\n@media(max-width:1180px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:18px}\n  .rhiUxPageHero{height:140px;min-height:140px}\n  .rhiUxPageHeroCopy{width:51%;padding:18px 14px 16px 18px}\n  .rhiUxPageHeroArt{inset:0 0 0 30%}\n  .rhiUxStatusItem{grid-template-columns:40px minmax(0,1fr);padding:9px 10px;min-height:66px}\n  .rhiUxStatusIcon{width:37px;height:37px}\n}\n@media(max-width:760px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:10px;--rhi-page-pad-y:9px;--rhi-font-body:12px;--rhi-font-small:10.75px}\n  .rhiUxDomainShell{grid-template-columns:1fr}.rhiUxCompanyBrand{display:none}.rhiUxDomainShellTop{grid-template-columns:1fr;padding:10px 12px}.rhiUxDomainIdentity{min-height:auto}.rhiUxDomainShellBottom{padding:7px 12px 9px}\n  .rhiUxPageHero{height:128px;min-height:128px;border-radius:14px}\n  .rhiUxPageHeroCopy{width:59%;padding:18px 9px 16px 13px}\n  .rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{font-size:27px;letter-spacing:-.032em}\n  .rhiUxPageHeroCopy p{font-size:11px;line-height:1.32;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n  .rhiUxPageHeroArt{inset:0 0 0 34%}\n  .rhiUxStatusGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .rhiUxStatusItem{min-height:74px;grid-template-columns:34px minmax(0,1fr);gap:7px;padding:8px}\n  .rhiUxStatusIcon{width:32px;height:32px;border-radius:9px}.rhiUxStatusIcon ha-icon{--mdc-icon-size:20px}\n  .rhiUxQuickActionBar,.rhiEnergyQuickActions,.rhi-top-actions{overflow-x:auto;flex-wrap:nowrap}\n  .rhiUxQuickActionBar>small,.rhiEnergyQuickActions>small,.rhi-top-actions-title,.rhiUxQuickAction,.rhiUxQuickActionBar button,.rhiEnergyQuickActions .hiAction,.rhi-top-action{flex:0 0 auto}\n  .rhiUxConclusion{grid-template-columns:1fr}\n}\n@media(max-width:430px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:8px;--rhi-page-pad-y:8px}\n  .rhiUxPageHero{height:118px;min-height:118px}\n  .rhiUxPageHeroCopy{width:64%;padding:16px 8px 14px 11px}\n  .rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{font-size:24px}\n  .rhiUxPageHeroCopy p{font-size:10.5px;-webkit-line-clamp:2}\n  .rhiUxPageHeroArt{inset:0 0 0 38%}\n  .rhiUxStatusGrid{grid-template-columns:1fr 1fr}\n}\n\n/* Optional body/section-scoped view and filter controls. */\n.rhiUxContextBar{\n  min-height:42px;padding:4px 7px;margin:0 0 8px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);\n  background:#fff;box-shadow:var(--rhi-shadow-sm);display:flex;align-items:center;gap:7px;flex-wrap:wrap;\n}\n.rhiUxContextBar>small{\n  font-size:var(--rhi-font-label);letter-spacing:.10em;text-transform:uppercase;color:#476487;font-weight:var(--rhi-weight-medium);white-space:nowrap;\n}\n.rhiUxContextControls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.rhiUxContextControl{\n  min-height:32px;border:1px solid #D6E0EB;border-radius:9px;background:#fff;color:#355D96;font:inherit;font-size:11.5px;font-weight:var(--rhi-weight-medium);padding:0 11px;cursor:pointer;white-space:nowrap;\n}\n.rhiUxContextControl.active,.rhiUxContextControl[aria-pressed=\"true\"]{background:var(--rhi-color-primary-soft);border-color:#CFDEF1;color:#0F4CA4}\n.rhiUxContextControl:disabled{opacity:.46}\n@media(max-width:760px){.rhiUxContextBar{overflow-x:auto;flex-wrap:nowrap}.rhiUxContextBar>small,.rhiUxContextControls,.rhiUxContextControl{flex:0 0 auto}}\n\n/* Canonical cross-domain appearance picker. Domains own catalogs and persistence. */\n.rhiUxVisualPickerBackdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.44);display:grid;place-items:center;padding:20px}\n.rhiUxVisualPickerPanel{width:min(920px,94vw);max-height:min(82vh,760px);overflow:hidden;background:#fff;border:1px solid var(--rhi-color-line);border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.24);padding:16px;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:10px}\n.rhiUxVisualPickerHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-height:0}\n.rhiUxVisualPickerHead small{font-size:var(--rhi-font-label);font-weight:800;letter-spacing:.12em;color:#64748b}.rhiUxVisualPickerHead h3{margin:2px 0 0;font-size:20px}.rhiUxVisualPickerHead p{margin:3px 0 0;font-size:11px;color:#64748b}\n.rhiUxVisualPickerFilters{display:flex;gap:6px;flex-wrap:wrap;margin:0;min-height:0}\n.rhiUxVisualPickerFilters button{border:1px solid #dbe3ee;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer}.rhiUxVisualPickerFilters button.selected{border-color:#93c5fd;background:#eff6ff;color:#1d4ed8}\n.rhiUxVisualChoiceGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:142px;gap:8px;margin:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px 1px;align-content:start}\n.rhiUxVisualChoice{height:142px;min-height:142px;max-height:142px;display:grid;grid-template-rows:86px minmax(0,1fr);gap:6px;align-items:stretch;text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px;cursor:pointer;overflow:hidden}.rhiUxVisualChoice:hover{border-color:#93c5fd;background:#f8fbff}.rhiUxVisualChoice.selected{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12);background:#f8fbff}\n.rhiUxVisualChoiceImage{width:100%;height:86px;min-width:0;min-height:86px;max-width:none;max-height:86px;display:grid;place-items:center;overflow:hidden}.rhiUxVisualChoiceImage img{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center}\n.rhiUxVisualChoiceCopy{min-width:0;align-self:end}.rhiUxVisualChoiceCopy small,.rhiUxVisualChoiceCopy b,.rhiUxVisualChoiceCopy em{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rhiUxVisualChoiceCopy small{font-size:var(--rhi-font-label);color:#64748b;text-transform:uppercase}.rhiUxVisualChoiceCopy b{font-size:12px;margin-top:1px}.rhiUxVisualChoiceCopy em{font-size:var(--rhi-font-small);color:#64748b;font-style:normal;margin-top:1px}\n.rhiUxVisualPickerRefine{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:8px;margin:0}.rhiUxVisualPickerRefine label span{display:block;font-size:var(--rhi-font-label);color:#64748b;margin-bottom:3px}.rhiUxVisualPickerRefine select{width:100%;height:34px;border:1px solid #dbe3ee;border-radius:8px;background:#fff;padding:0 8px}\n.rhiUxVisualPickerFooter{display:flex;align-items:center;gap:8px;margin:0;padding-top:9px;border-top:1px solid #edf1f6}.rhiUxVisualPickerSpacer{flex:1}.rhiUxVisualPickerFooter button{height:34px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;padding:0 12px;font-size:var(--rhi-font-small);font-weight:700}.rhiUxVisualPickerFooter button.primary{background:#0b65ea;color:#fff;border-color:#0b65ea}.rhiUxVisualPickerFooter button:disabled{opacity:.45}\n@media(max-width:900px){.rhiUxVisualChoiceGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:560px){.rhiUxVisualPickerBackdrop{padding:8px}.rhiUxVisualPickerPanel{width:96vw;max-height:88vh;padding:12px}.rhiUxVisualChoiceGrid{grid-template-columns:1fr;grid-auto-rows:116px}.rhiUxVisualChoice{height:116px;min-height:116px;max-height:116px;grid-template-columns:94px minmax(0,1fr);grid-template-rows:1fr}.rhiUxVisualChoiceImage{width:94px;height:86px;min-width:94px;max-width:94px}.rhiUxVisualChoiceCopy{align-self:center}.rhiUxVisualPickerRefine{grid-template-columns:1fr 1fr}.rhiUxVisualPickerFooter{flex-wrap:wrap}}\n\n\n/* Canonical page and asset composition primitives. */\n.rhiUxPage{display:block;width:100%;max-width:var(--rhi-page-max);margin:0 auto;padding:var(--rhi-page-pad-y) var(--rhi-page-pad-x);box-sizing:border-box}\n.rhiUxPageContent{display:grid;gap:var(--rhi-space-3);margin-top:var(--rhi-space-3)}\n.rhiUxAssetCardShell{display:grid;gap:var(--rhi-space-3);min-width:0;padding:12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface);box-shadow:var(--rhi-shadow-sm)}\n.rhiUxAssetCardIdentity,.rhiUxAssetCardFacts,.rhiUxAssetCardRelationships,.rhiUxAssetCardActions,.rhiUxAssetCardDetails,.rhiUxAssetCardFeedback{min-width:0}\n.rhiUxAssetCardRelationships{display:grid;gap:var(--rhi-space-2)}\n.rhiUxAssetCardActions{display:flex;align-items:center;gap:var(--rhi-space-2);flex-wrap:wrap}\n.rhiUxAssetCardDetails:empty,.rhiUxAssetCardFeedback:empty{display:none}\n.rhiUxAssetIdentity{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;min-width:0}\n.rhiUxAssetVisual{width:72px;height:58px;display:grid;place-items:center;overflow:hidden}\n.rhiUxAssetVisual img{display:block;width:100%;height:100%;object-fit:contain}\n.rhiUxAssetIdentityCopy{min-width:0}.rhiUxAssetIdentityCopy small{display:block;color:var(--rhi-color-muted);font-size:var(--rhi-font-label);text-transform:uppercase;letter-spacing:.08em}\n.rhiUxAssetIdentityCopy h2{margin:2px 0;font-size:var(--rhi-font-section);line-height:1.12}.rhiUxAssetIdentityCopy p{margin:0;color:var(--rhi-color-muted);font-size:var(--rhi-font-body)}\n.rhiUxAssetFactGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--rhi-space-2)}\n.rhiUxAssetFact{min-width:0;padding:9px 10px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface)}\n.rhiUxAssetFact small,.rhiUxAssetFact b,.rhiUxAssetFact span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rhiUxAssetFact small{font-size:var(--rhi-font-label);color:var(--rhi-color-muted)}.rhiUxAssetFact b{margin-top:2px;font-size:13px}.rhiUxAssetFact span{margin-top:2px;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxAssetRelationship{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 10px;border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface-soft)}\n.rhiUxAssetRelationship small,.rhiUxAssetRelationship b,.rhiUxAssetRelationship span{display:block}.rhiUxAssetRelationship small,.rhiUxAssetRelationship span{color:var(--rhi-color-muted);font-size:var(--rhi-font-small)}\n.rhiUxAssetDisclosure{border-top:1px solid var(--rhi-color-line-soft);padding-top:8px}.rhiUxAssetDisclosure summary{cursor:pointer;font-weight:var(--rhi-weight-medium)}\n.rhiUxAssetDisclosure>div{padding-top:8px}\n.rhiUxWriteFeedback{margin-top:6px;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}.rhiUxWriteFeedback[data-state=\"success\"]{color:#15803D}.rhiUxWriteFeedback[data-state=\"error\"]{color:var(--rhi-color-error)}\n@media(max-width:760px){.rhiUxAssetCardShell{padding:10px}.rhiUxAssetFactGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:430px){.rhiUxAssetCardShell{gap:var(--rhi-space-2);padding:9px}.rhiUxAssetFactGrid{grid-template-columns:1fr 1fr}}\n\n\n/* Compact asset grammar. Opt-in: existing page heroes, navigation and panels are unchanged.\n   Domains own asset facts and relationships; Core only lays out their presentation. */\n.rhiUxAssetRow{\n  display:grid;grid-template-columns:52px minmax(0,1fr) minmax(76px,max-content) auto;\n  align-items:center;gap:10px;min-width:0;padding:8px 10px;\n  border-bottom:1px solid var(--rhi-color-line-soft);\n}\n.rhiUxAssetRow:last-child{border-bottom:0}\n.rhiUxAssetImage{\n  display:flex;align-items:center;justify-content:center;width:52px;height:52px;\n  border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface-soft);overflow:hidden;\n}\n.rhiUxAssetImage img{display:block;width:100%;height:100%;object-fit:contain}\n.rhiUxAssetRowIdentity{display:grid;gap:3px;min-width:0}\n.rhiUxAssetName{font-weight:var(--rhi-weight-strong);overflow-wrap:anywhere}\n.rhiUxAssetContext,.rhiUxAssetRowRelationship{font-size:var(--rhi-font-small);color:var(--rhi-color-muted);line-height:1.25}\n.rhiUxAssetRowRelationship .rhiUxAssetRelationshipLink{color:var(--rhi-color-primary);text-decoration:underline;text-underline-offset:2px}\n.rhiUxAssetRowRelationship .rhiUxAssetRelationshipLink:focus-visible{outline:2px solid var(--rhi-color-primary);outline-offset:3px}\n.rhiUxAssetLive{display:grid;justify-items:end;gap:3px;text-align:right;min-width:76px}\n.rhiUxAssetPower{font-size:var(--rhi-font-card);font-weight:var(--rhi-weight-strong);font-variant-numeric:tabular-nums;white-space:nowrap}\n.rhiUxAssetState{font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxAssetExpand{display:flex;align-items:center;justify-content:center;min-width:32px;min-height:36px}\n@media(max-width:430px){\n  .rhiUxAssetRow{grid-template-columns:42px minmax(0,1fr) minmax(64px,max-content) auto;gap:7px;padding:7px 5px}\n  .rhiUxAssetImage{width:42px;height:42px}\n  .rhiUxAssetLive{min-width:64px}\n}\n\n/* Opt-in time-series presentation: preserve domain-owned data, periods and charts. */\n.rhiUxChartPanel{min-width:0;padding:12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface)}\n.rhiUxChartHeader{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px}\n.rhiUxChartLegend{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxChartViewport{width:100%;min-width:0;overflow-x:auto}\n.rhiUxChartViewport svg,.rhiUxChartViewport canvas{display:block;max-width:100%}\n.rhiUxChartEmpty{padding:20px 12px;text-align:center;color:var(--rhi-color-muted);font-size:var(--rhi-font-small)}\n@media(max-width:760px){.rhiUxChartPanel{padding:9px}.rhiUxChartHeader{align-items:flex-start}}\n";
const RHI_MM_DOMAIN_CSS=":host{display:block;min-width:0;background:#f5f7fb;color:var(--rhi-color-text);font-family:var(--rhi-font-family)}\nha-card{background:transparent;border:0;box-shadow:none;overflow:visible}\n.mm-shell{max-width:1290px;margin:auto;padding:12px 16px 20px}\n.mm-page.rhiUxPage{gap:0;max-width:none;padding:0;min-width:0}.mm-page .rhiUxPageContent{margin-top:0;min-width:0}\n.mm-shell .rhiUxDomainShell{margin-bottom:10px}\n/* One primary tab row; no duplicated sub-navigation or skill-specific dashboard. */\n.mm-shell .rhiUxDomainShellBottom{display:none}\n/* Stable object locator between operational, configuration and diagnostic tabs.\n   Compact at iPad width; folds/technical evidence remain inside existing views. */\n.mm-object-context{display:flex;align-items:center;gap:9px;min-width:0;flex-wrap:wrap;\n  margin:0 0 9px;padding:7px 11px;border:1px solid #dce7f1;border-radius:11px;\n  background:#fff;color:#244863;font-size:12px}\n.mm-object-context-name{display:inline-flex;align-items:center;gap:6px;\n  min-width:0;max-width:100%;font-weight:700;overflow-wrap:anywhere}\n.mm-object-context-name ha-icon{--mdc-icon-size:17px;color:#266aa0}\n.mm-object-context-status{font-size:11px;color:#627e93;overflow-wrap:anywhere}\n.mm-object-context .mm-link{margin-left:auto;min-height:36px;font-size:11px}\n@media(max-width:430px){.mm-object-context{padding:7px 9px;gap:6px}\n  .mm-object-context .mm-link{margin-left:0}}\n.mm-native-media-link{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:44px;min-width:44px;padding:6px 9px;border:1px solid #d4e4f5;border-radius:9px;background:#f5f9ff;color:#175aa3;font:inherit;font-size:11px;font-weight:650;cursor:pointer}\n.mm-native-media-link ha-icon{--mdc-icon-size:17px}\n.mm-native-media-link:focus-visible{outline:2px solid #1267be;outline-offset:2px}\n.mm-cockpit-remote-fold{min-width:0;border:1px solid #dce6f0;border-radius:12px;padding:10px;background:#fff}\n.mm-cockpit-remote-fold>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-size:13px;font-weight:650;color:#155ca6}\n.mm-cockpit-remote-fold .mm-focused-remote{margin:4px 0 0;border:0;box-shadow:none;padding:0}\n.mm-shell .rhiUxPageHero{border-radius:17px}\n.mm-shell .rhiUxPageHeroArt:before{background:linear-gradient(90deg,#fff 0%,rgba(255,255,255,.94) 9%,rgba(255,255,255,.62) 28%,transparent 66%)}\n.mm-hero-frame{position:relative;min-width:0}\n.mm-hero-actions{position:absolute;z-index:5;right:16px;bottom:12px;display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;max-width:95%}\n.mm-hero-settings{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:34px;padding:6px 9px;border-radius:9px;background:rgba(255,255,255,.94);border:1px solid #dce7f4;color:#155ca6;font-size:12px;font-weight:650;text-decoration:none;cursor:pointer;font-family:inherit}\n.mm-hero-settings ha-icon{--mdc-icon-size:17px}\n.mm-hero-settings:focus-visible{outline:2px solid #1267be;outline-offset:2px}\n@media(max-width:430px){.mm-hero-actions{right:7px;bottom:5px;gap:4px}.mm-hero-settings{min-height:30px;padding:4px 6px;font-size:10px}.mm-shell .rhiUxPageHeroCopy{padding-bottom:48px}}\n.mm-shell .rhiUxTechnicalFooter{margin:12px 0 0;opacity:.8}\n.mm-section{border:1px solid var(--rhi-color-line);border-radius:15px;padding:14px 15px;background:#fff;box-shadow:var(--rhi-shadow-md)}\n.mm-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:13px}.mm-heading h2{font-size:20px;margin:0 0 2px;font-weight:650}.mm-heading p{font-size:11px;margin:0;color:var(--rhi-color-muted)}\n.mm-room-grid,.mm-activities,.mm-diag-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.mm-room-card,.mm-surface{min-width:0;background:#fff;border:1px solid #dce6f0;border-radius:14px;padding:14px;box-shadow:0 3px 10px rgba(15,35,80,.028)}\n.mm-room-head{display:flex;align-items:center;gap:10px}.mm-room-head>div{flex:1;min-width:0}.mm-room-head small,.mm-room-current small{display:block;color:#7084a1;font-weight:650;font-size:10px;letter-spacing:.08em}.mm-room-head h3{font-size:17px;margin:1px 0;font-weight:650}.mm-room-glyph,.mm-role{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:11px;background:#ecf4ff;color:#2266c3}.mm-room-glyph ha-icon{--mdc-icon-size:23px}\n.mm-phase{display:inline-flex;align-items:center;justify-content:center;font-size:10px;padding:6px 8px;white-space:nowrap;border-radius:100px;background:#f2f5f9;color:#58718d}.mm-phase-good{background:#edfaf2;color:#16864d}.mm-phase-warn{background:#fff3e8;color:#a76120}.mm-phase-idle{background:#f3f6fa;color:#68798e}\n.mm-room-current{margin:11px 0 9px;padding:10px 11px;background:#f7faff;border:1px solid #edf1f7;border-radius:9px;display:grid;gap:2px}.mm-room-current>b{font-size:15px;font-weight:650}.mm-room-current>span{color:#667891;font-size:11px}\n.mm-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:10px}.mm-activity,.mm-room-foot button,.mm-room-picker button,.mm-link{display:inline-flex;align-items:center;gap:5px;background:white;border:1px solid #d9e4f2;color:#145bb1;border-radius:8px;min-height:33px;padding:5px 9px;cursor:pointer;font:inherit;font-size:11px;font-weight:600;line-height:1.25}.mm-activity ha-icon,.mm-room-foot ha-icon,.mm-link ha-icon{--mdc-icon-size:16px}.mm-activity.active,.mm-room-picker button.active{background:#eaf3ff;border-color:#b4d5ff;color:#1253a5}.mm-activity:not(:disabled):hover,.mm-link:hover,.mm-room-picker button:hover{background:#ecf4ff}.mm-activity:disabled,.mm-room-foot button:disabled{opacity:.40;cursor:not-allowed}.mm-room-foot{display:flex;gap:7px;align-items:center;margin-top:12px;border-top:1px solid #edf1f6;padding-top:11px}.mm-room-foot .mm-link{margin-left:auto}\n.mm-room-error{color:#a6352a;background:#fff5f3;border:1px solid #f4d8d3;border-radius:8px;padding:8px;font-size:11px;margin:8px 0 0;overflow-wrap:anywhere}.mm-nowplaying{display:flex;gap:7px;color:#516e91;font-size:11px;align-items:center}.mm-nowplaying ha-icon{--mdc-icon-size:17px}\n.mm-link{border:0;color:#1467f5;background:none}.mm-room-picker{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.mm-detail-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:10px}.mm-detail-grid>div{min-width:0;display:flex;flex-direction:column;gap:10px}\n.mm-surface h3{font-size:16px;margin:0 0 13px;color:#10213d}.mm-surface>p{margin-top:9px}.mm-media-detail{display:flex;gap:12px;align-items:center}.mm-media-detail img{width:75px;height:70px;object-fit:cover;border-radius:9px}.mm-media-detail b{font-size:13px}.mm-media-detail p,.mm-media-detail small{color:#687d92;font-size:11px;margin:2px 0}.mm-audio-readback{display:flex;align-items:center;gap:8px;margin-top:11px;padding-top:9px;border-top:1px solid #edf1f5;color:#516e91;font-size:12px}\n.mm-device-list{display:grid;gap:6px}.mm-device-row{display:flex;gap:10px;align-items:center;border:1px solid #edf2f8;padding:8px;border-radius:9px}.mm-device-row>div{flex:1;min-width:0}.mm-device-row b{font-size:12px;display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.mm-device-row small{font-size:10px;color:#6d829a;display:block}.mm-device-row button{border:0;background:none;color:#1467f5;cursor:pointer}.mm-device-row button ha-icon{--mdc-icon-size:17px}\n.mm-route{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #eaf0f8;padding:8px 0;font-size:11px}.mm-route span{color:#5d7591}.mm-device-table{display:grid;gap:0}.mm-table-head,.mm-table-row{display:grid;grid-template-columns:1.7fr 1.2fr 1fr .8fr;gap:12px;align-items:center;padding:11px 12px;border-bottom:1px solid #e8eff7}.mm-table-head{font-size:10px;text-transform:uppercase;letter-spacing:.04em;background:#f7faff;color:#627c9c}.mm-table-row{font-size:12px}.mm-table-row span{overflow-wrap:anywhere}\n.mm-diag-grid{align-items:start}.mm-diag-status{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #eef3f9;font-size:11px}.mm-diag-status span{color:#5e718b}.mm-tech{font-size:10px;color:#65758b;overflow-wrap:anywhere}.mm-tech p{margin:5px 0}.mm-surface details{margin-top:11px;font-size:11px}.mm-surface summary{cursor:pointer;color:#1467f5;font-weight:600}\n.mm-callout{display:flex;align-items:flex-start;gap:12px;border:1px solid #d9e4f1;border-radius:12px;background:#fff;padding:18px}.mm-callout>ha-icon{color:#467bb8;--mdc-icon-size:28px}.mm-callout b{font-size:16px}.mm-callout p{font-size:12px;color:#61758e;margin:7px 0 0;line-height:1.5}.mm-attention{border-color:#ebd5af;background:#fffdf9}.mm-muted{color:#6e829b;font-size:11px}\n.mm-shell .rhiUxWriteFeedback{margin:0 0 11px}\n@media(max-width:1000px){.mm-room-grid,.mm-activities,.mm-diag-grid{grid-template-columns:1fr}.mm-detail-grid{grid-template-columns:1fr}}\n@media(max-width:760px){.mm-shell{padding:8px}.mm-section{padding:11px}.mm-shell .rhiUxPageHeroCopy{width:78%}.mm-room-head h3{font-size:15px}.mm-table-head,.mm-table-row{grid-template-columns:1.2fr 1fr .7fr}.mm-table-head span:last-child,.mm-table-row span:last-child{display:none}}\n@media(max-width:430px){.mm-shell .rhiUxPageHeroCopy{width:95%;padding-right:10px}.mm-activity,.mm-room-foot button{min-height:36px}.mm-room-foot{flex-wrap:wrap}.mm-room-foot .mm-link{margin-left:0}.mm-device-row .mm-phase{display:none}}\n\n.mm-native-controls{display:grid;gap:10px}.mm-native-device{display:grid;gap:8px;min-width:0;border-top:1px solid var(--rhi-color-line);padding-top:10px}.mm-native-device small{color:var(--rhi-color-muted)}.mm-native-buttons{display:flex;flex-wrap:wrap;gap:6px}.mm-native-buttons button,.mm-native-device select{min-height:36px;border:1px solid var(--rhi-color-line);border-radius:8px;background:var(--card-background-color,#fff);color:inherit;padding:6px 10px;font:inherit;max-width:100%}.mm-native-buttons button:disabled,.mm-native-device select:disabled{opacity:.5;cursor:not-allowed}.mm-native-device label{display:grid;gap:4px;font-size:12px}.mm-native-device input{max-width:100%;width:100%}.mm-native-device details{min-width:0}.mm-native-device summary{cursor:pointer;padding:6px 0}\n\n.mm-title{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0 12px}.mm-title h2{font-size:20px;margin:0}.mm-title a{text-decoration:none}.mm-quick-controls{display:grid;gap:5px;margin-top:8px}.mm-quick-controls .mm-native-device{gap:5px}.mm-context{margin-top:10px}.mm-context-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.mm-context-toolbar h3{margin:0}.mm-context-summary{display:flex;gap:6px;flex-wrap:wrap;min-width:0}.mm-context-summary button{min-height:44px;border:1px solid var(--rhi-color-line);border-radius:8px;background:transparent;color:inherit;padding:5px 10px;font:inherit;font-weight:600;cursor:pointer}.mm-context-summary button[aria-expanded=true]{background:#eaf3ff;color:#1253a5}.mm-context-due{font-size:12px;overflow-wrap:anywhere;padding-top:6px}.mm-context-due:empty{display:none}.mm-context [data-mm-expanded]{margin-top:8px}.mm-room-card button,.mm-native-buttons button,.mm-native-device select,.mm-room-picker button{min-height:44px}.mm-shell button:focus-visible,.mm-shell a:focus-visible,.mm-shell input:focus-visible,.mm-shell select:focus-visible{outline:2px solid #1267be;outline-offset:2px}.mm-native-device label{font-size:13px}.mm-device-row button{min-width:44px;min-height:44px}.mm-native-device input[type=range]{min-height:44px}.mm-room-head h3,.mm-device-row b{overflow-wrap:anywhere;white-space:normal}.mm-phase{white-space:normal;text-align:center}\n\n.mm-remote{padding:2px 0}.mm-remote-navigation{display:grid;grid-template-columns:repeat(3,minmax(44px,60px));grid-template-rows:repeat(3,minmax(44px,auto));gap:6px;justify-content:center;margin:10px 0}.mm-remote-key{display:flex;min-width:0}.mm-remote-key button{width:100%;min-height:44px}.mm-remote-key-up{grid-area:1 / 2}.mm-remote-key-left{grid-area:2 / 1}.mm-remote-key-ok{grid-area:2 / 2}.mm-remote-key-right{grid-area:2 / 3}.mm-remote-key-down{grid-area:3 / 2} .mm-remote-layout{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin:6px 0}.mm-remote-layout .mm-remote-navigation{flex:none;margin:0}.mm-remote-auxiliary{flex:1 1 100px;align-content:center;justify-content:center;max-width:220px}.mm-remote-auxiliary .mm-remote-command{flex:0 0 auto;min-width:44px}.mm-remote>details{margin:5px 0 0;padding:4px 8px;background:var(--card-background-color,#fff);border:1px solid var(--rhi-color-line);border-radius:8px}.mm-remote>details summary{min-height:44px;display:flex;align-items:center}.mm-remote>details .mm-native-buttons{padding:6px 0}.mm-remote-key button:focus-visible,.mm-remote>details summary:focus-visible{outline:2px solid #1267be;outline-offset:2px}\n\n\n/* Compact room-first Premium overview. Actual room health/readback comes from\n   the backend; fold state is presentation-only and never changes commands. */\n.mm-floor-nav{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 14px}\n.mm-floor-nav button{display:inline-flex;gap:6px;align-items:center;min-height:42px;padding:7px 12px;border-radius:10px;background:#fff;color:#274d79;border:1px solid #dce6f2;font:inherit;font-size:12px;font-weight:650;cursor:pointer}\n.mm-floor-nav button.active{background:#e8f2ff;border-color:#9fc5f1;color:#135baa}\n.mm-floor-nav ha-icon{--mdc-icon-size:17px}\n.mm-room-stack{display:grid;grid-template-columns:1fr;gap:9px}\n.mm-compact-room{min-width:0;border:1px solid #dce6f0;border-radius:15px;background:#fff;box-shadow:0 3px 11px rgba(26,52,88,.04);overflow:hidden}\n.mm-compact-room[open]{border-color:#acc9ed;box-shadow:0 5px 19px rgba(21,73,125,.075)}\n.mm-room-needs-attention{border-color:#ecd2ad}\n.mm-compact-room>summary{list-style:none;cursor:pointer}\n.mm-compact-room>summary::-webkit-details-marker{display:none}\n.mm-compact-summary{display:grid;grid-template-columns:40px minmax(0,1fr) auto auto 18px;gap:10px;align-items:center;min-height:76px;padding:11px 14px}\n.mm-compact-identity{display:grid;min-width:0;gap:3px}\n.mm-compact-identity>b{font-size:15px;line-height:1.2;color:#152c48;overflow-wrap:anywhere}\n.mm-compact-identity>small{font-size:11px;color:#68809e;overflow-wrap:anywhere}\n.mm-compact-current{font-size:12px;font-weight:600;color:#315b88;overflow-wrap:anywhere}\n.mm-compact-count{display:inline-flex;align-items:center;gap:5px;color:#6b8199;font-size:11px;white-space:nowrap}\n.mm-compact-count ha-icon{--mdc-icon-size:17px}\n.mm-expand-icon{--mdc-icon-size:18px;color:#436e99;transition:transform .15s ease}\n.mm-compact-room[open]>.mm-compact-summary>.mm-expand-icon{transform:rotate(180deg)}\n.mm-compact-expanded{border-top:1px solid #edf1f7;padding:6px 14px 12px}\n.mm-compact-expanded .mm-controls{margin:7px 0 11px}\n.mm-compact-expanded .mm-room-foot{margin-top:10px;padding-top:9px}\n.mm-compact-devices{display:flex;flex-wrap:wrap;gap:7px}\n.mm-compact-device{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:5px 8px;border-radius:9px;background:#f4f8fc;border:1px solid #e7edf6;color:#34516e;font-size:11px;font-weight:600}\n.mm-compact-device ha-icon{--mdc-icon-size:16px;color:#338e80}\n.mm-compact-device small{font-size:10px;font-weight:400;color:#687c93}\n.mm-compact-device-warn{background:#fff7ef;border-color:#f1d9b7}\n.mm-compact-device-warn ha-icon{color:#b46d24}\n.mm-compact-error{margin-top:8px}.mm-compact-error summary{font-size:11px;color:#a55232}\n.mm-room-location{color:#647d98;font-size:12px;margin:0 0 13px}\n.mm-native-fold,.mm-routes-fold{padding:12px 14px}\n.mm-native-fold>summary,.mm-routes-fold>summary{font-size:14px;font-weight:650;color:#164e91;cursor:pointer;min-height:28px}\n.mm-native-fold[open]>.mm-native-controls,.mm-routes-fold[open]>.mm-device-list{margin-top:12px}\n.mm-setup-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.mm-setup-room{min-width:0;border:1px solid #dce6f2;background:#fff;padding:13px;border-radius:14px}\n.mm-setup-head{display:flex;gap:9px;align-items:center;justify-content:space-between}\n.mm-setup-head h3{font-size:15px;margin:0 0 4px;color:#122f50}\n.mm-setup-caption{font-size:11px;color:#68819a}\n.mm-setup-activities{display:grid;gap:7px;margin:12px 0}\n.mm-setup-activity{display:grid;gap:4px;padding:9px 11px;border-radius:10px;border:1px solid #edf1f7;background:#f9fbfe}\n.mm-setup-activity b{font-size:12px;color:#193d65}\n.mm-setup-activity small{font-size:10px;color:#6e8197}\n.mm-setup-actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-top:10px}\n.mm-setup-actions a{display:inline-flex;align-items:center;min-height:40px;gap:6px;border:1px solid #d4e3f3;border-radius:9px;padding:7px 10px;color:#1759a5;font-size:12px;text-decoration:none;font-weight:650}\n.mm-setup-actions a ha-icon{--mdc-icon-size:16px}\n.mm-setup-actions button{min-height:40px}\n.mm-overview .mm-heading{margin-bottom:11px}\n.mm-overview .mm-room-card{min-width:0}\n.mm-floor-nav button:focus-visible,.mm-compact-room>summary:focus-visible,.mm-setup-actions a:focus-visible{outline:2px solid #1267be;outline-offset:2px}\n@media(max-width:760px){.mm-setup-grid{grid-template-columns:1fr}.mm-compact-summary{grid-template-columns:35px minmax(0,1fr) auto 18px;gap:8px;padding:9px 10px}.mm-compact-count{display:none}.mm-compact-expanded{padding:6px 10px 11px}}\n@media(max-width:430px){.mm-floor-nav button{padding:6px 9px;font-size:11px}.mm-compact-summary{grid-template-columns:30px minmax(0,1fr) auto 14px;gap:6px}.mm-compact-summary .mm-room-glyph{width:30px;height:30px}.mm-compact-identity>b{font-size:13px}.mm-compact-current{font-size:11px}.mm-compact-summary .mm-phase{max-width:94px;font-size:9px;padding:5px 7px}.mm-compact-identity>small{font-size:10px}}\n\n/* Keep backend-confirmed attention visible on collapsed room cards. */\n.mm-compact-warning{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;color:#9d5429;font-size:11px;line-height:1.35;overflow-wrap:anywhere}\n\n/* Explain only native source/route readback; collapse secondary detail. */\n.mm-setup-devices{margin-top:7px;border-top:1px solid #edf1f7;padding-top:7px}\n.mm-setup-devices>summary{cursor:pointer;color:#506f8e;font-size:12px;min-height:32px;padding-top:5px}\n.mm-setup-device-list{display:flex;gap:6px;flex-wrap:wrap;padding:7px 0}\n.mm-setup-device{font-size:11px;background:#f3f7fc;color:#365574;padding:5px 8px;border-radius:8px}\n.mm-setup-device b{font-size:10px;text-transform:capitalize}\n.mm-setup-device small{color:#637993}\n.mm-setup-device-warn,.mm-diag-route-review{background:#fff7ee;color:#985d2d}\n.mm-diag-explain{margin:11px 0;padding:9px;border-radius:9px;border:1px solid #e4ecf5}\n.mm-diag-explain h4{font-size:12px;margin:0 0 7px}\n.mm-diag-explain>summary{cursor:pointer;font-weight:600;color:#24588b;min-height:30px}\n.mm-diag-routes{margin-top:8px}\n.mm-diag-route{display:grid;gap:3px;min-width:0;border-bottom:1px solid #ecf1f8;padding:7px;font-size:11px;overflow-wrap:anywhere}\n.mm-diag-route b{font-size:12px}.mm-diag-route small{color:#677f9a}\n.mm-recover{margin-top:11px;border:1px solid #d4e2f2}\n\n/* Server-owned Options Flow forms: one transient editor, no persisted UI config. */\n.mm-options-editor{margin:10px 0 15px;border-color:#b8d3f1;background:#fcfdff}\n.mm-options-editor h3{margin:0 0 8px}\n.mm-options-description{font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere;color:#4c637b;max-height:260px;overflow:auto}\n.mm-option-fields{display:grid;gap:12px;margin:14px 0}\n.mm-option-field{display:grid;gap:5px;font-size:12px;font-weight:600;color:#34506d;min-width:0}\n.mm-option-field input:not([type=checkbox]),.mm-option-field select,.mm-option-field textarea{min-height:44px;max-width:100%;width:100%;padding:8px 10px;border-radius:9px;border:1px solid #c8d8e9;background:#fff;color:#183654;font:inherit}\n.mm-option-field textarea.mm-option-yaml{min-height:210px;max-height:560px;resize:vertical;white-space:pre;overflow:auto;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12px;line-height:1.5}\n.mm-option-field{max-width:100%}.mm-table-asset{min-width:0;overflow-wrap:anywhere}\n.mm-device-detail{margin-top:8px}.mm-device-detail>summary{cursor:pointer;font-size:11px;color:#406486;min-height:28px;padding:5px 0}\n.mm-device-detail-content{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));align-items:center;padding:8px;border-radius:12px;background:#faf7f3;border:1px solid #eee5dd;max-width:440px}\n.mm-device-detail-content .mm-device-art{width:min(100%,220px);height:auto;aspect-ratio:1/1;border-radius:12px}\n.mm-device-detail-content .mm-device-art img{width:100%;height:100%;object-fit:contain}\n.mm-device-detail-content strong{font-size:12px;overflow-wrap:anywhere}\n.mm-device-detail-content small{display:block;font-size:11px;color:#637993;margin-top:4px}\n.mm-device-identity{display:flex;align-items:center;gap:9px;min-width:0}.mm-device-identity ha-icon{--mdc-icon-size:27px;color:#547ca4;flex:none}.mm-device-identity>div{min-width:0;display:grid;gap:2px}.mm-device-identity small{display:block;font-size:10px;color:var(--rhi-color-muted);overflow-wrap:anywhere}\n.mm-device-art{display:inline-flex;align-items:center;justify-content:center;flex:none;width:72px;height:72px;overflow:hidden;border-radius:12px;background:#f3eee8;border:1px solid #e9e2d9}\n.mm-device-art img{display:block;width:100%;height:100%;object-fit:contain}\n.mm-device-art-neutral{background:#f1f5fa;color:#547ca4;border-color:#e1e9f3}\n.mm-device-art-neutral ha-icon{--mdc-icon-size:27px}\n.mm-device-identity>.mm-device-art{flex:none}\n.mm-activity-identity{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0}\n.mm-activity-identity>div:first-child{min-width:0}\n.mm-activity-identity small{display:block;overflow-wrap:anywhere}\n.mm-activity-visuals{display:flex;gap:4px;flex:none;max-width:46%;overflow:hidden}\n.mm-activity-visuals>.mm-device-art{width:38px;height:38px;border-radius:9px}\n.mm-activity-visuals>.mm-device-art-neutral ha-icon{--mdc-icon-size:20px}\n.mm-setup-device>.mm-device-art{width:30px;height:30px;vertical-align:middle;border-radius:7px;margin-right:6px}\n.mm-setup-device>.mm-device-art-neutral ha-icon{--mdc-icon-size:18px}\n@media(max-width:430px){.mm-device-art{width:44px;height:44px}.mm-activity-visuals{max-width:42%}.mm-activity-visuals>.mm-device-art{width:30px;height:30px}}\n\n.mm-option-field input[type=checkbox]{width:19px;height:19px}\n.mm-option-multiple{display:flex;flex-wrap:wrap;gap:7px;border:1px solid #dae5f1;border-radius:10px;padding:9px}\n.mm-option-multiple legend{font-size:12px;font-weight:650}\n.mm-option-multiple label{display:flex;align-items:center;gap:7px;padding:7px;border:1px solid #e4edf5;border-radius:8px;font-size:12px}\n.mm-options-editor .mm-setup-actions button,.mm-setup-activity .mm-setup-actions button,.mm-setup-room .mm-setup-actions button{min-height:40px;border:1px solid #c9dbef;border-radius:9px;padding:7px 10px;color:#205c99;background:#f8fbff;font:inherit;font-size:12px;cursor:pointer}\n.mm-options-editor .mm-setup-actions button:disabled{opacity:.45;cursor:not-allowed}\n.mm-setup-advanced{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}\n.mm-setup-advanced summary{min-height:40px;display:flex;align-items:center;color:#43678c;font-size:12px;cursor:pointer;padding:7px}\n.mm-setup-advanced[open]{width:100%}\n.mm-options-editor textarea:focus-visible,.mm-options-editor button:focus-visible,.mm-options-editor input:focus-visible,.mm-options-editor select:focus-visible{outline:2px solid #1267be;outline-offset:2px}\n@media(max-width:430px){.mm-setup-actions{gap:4px}.mm-options-editor{padding:9px}.mm-options-description{max-height:190px}}\n\n/* Room picker and active remote are content-only, not shared shell overrides. */\n.mm-room-picker>button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:44px}\n.mm-room-picker>button small{font-size:10px;font-weight:400;opacity:.8}\n.mm-focused-remote{margin:6px 0}.mm-focused-remote .mm-native-device{padding:6px 0;gap:5px}\n.mm-focused-remote .mm-native-buttons button{min-height:44px;min-width:44px}\n.mm-focused-remote .mm-remote-navigation{max-width:270px;margin:10px auto}\n.mm-context-settings{margin:10px 0}\n.mm-context-settings>summary{cursor:pointer;padding:8px 0;min-height:36px}\n@media(max-width:760px){.mm-room-picker{flex-wrap:wrap}.mm-focused-remote .mm-native-buttons{flex-wrap:wrap}}\n\n/* Contextual content only; keep the established shared shell. */\n.mm-room-operate{align-self:flex-start;margin:0 8px 10px;min-height:36px}.mm-compact-summary>.mm-device-art{width:38px;height:38px}.mm-focused-remote .mm-native-buttons{gap:6px}\n\n/* Approved Premium Settings: one category rail, one scoped editor. Existing\n   UX Core shell and Hero remain untouched. */\n.mm-settings-layout{display:grid;grid-template-columns:minmax(160px,210px) minmax(0,1fr);gap:12px;align-items:start}\n.mm-settings-menu{display:grid;gap:5px;padding:10px;border:1px solid #e4ebf5;border-radius:13px;background:#f8faff}\n.mm-settings-nav{min-height:44px;text-align:left;border:1px solid transparent;border-radius:9px;padding:9px 11px;background:transparent;color:#254769;font:inherit;font-size:13px;font-weight:600;cursor:pointer}\n.mm-settings-nav.active{background:#eaf3ff;border-color:#c5dbf6;color:#1254a1}\n.mm-settings-nav:disabled{opacity:.45;cursor:not-allowed}.mm-settings-nav small{display:block;font-size:10px;font-weight:400}\n.mm-settings-main{min-width:0;border:1px solid #e0e8f2;border-radius:13px;padding:15px;background:#fff}\n.mm-settings-heading,.mm-settings .mm-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n.mm-settings-heading h3{font-size:16px;margin:0;color:#173e66}\n.mm-settings-yaml{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:7px 11px;border:1px solid #cddfeb;border-radius:8px;background:#f7faff;color:#145eaa;font:inherit;font-size:12px;font-weight:650;cursor:pointer}\n.mm-settings-yaml ha-icon{--mdc-icon-size:17px}\n.mm-global-yaml{background:#eef5ff;border-color:#b7d3f4}\n.mm-settings-choices{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}\n.mm-settings-item{display:grid;gap:3px;min-height:44px;min-width:115px;max-width:240px;padding:8px 10px;text-align:left;background:#fff;border:1px solid #dfe7f2;border-radius:9px;color:#234567;cursor:pointer}\n.mm-settings-item.active{background:#f0f6ff;border-color:#a9caef}\n.mm-settings-item strong{font-size:12px}.mm-settings-item small{font-size:10px;color:#6c8095}\n.mm-settings-facts p{margin:6px 0;font-size:12px}\n.mm-script-devices{display:grid;gap:9px;margin-top:12px}\n.mm-script-device{border:1px solid #e2eaf3;border-radius:10px;overflow:hidden}\n.mm-script-device-head{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;padding:9px 11px;background:#f7faff}\n.mm-script-device-head strong{font-size:13px}.mm-script-device-head small{font-size:11px;color:#657c95;max-width:75%;overflow-wrap:anywhere}\n.mm-script-steps{list-style:none;margin:0;padding:6px 11px 9px 25px;display:grid;gap:3px}\n.mm-script-steps li{display:flex;justify-content:space-between;gap:8px;font-size:12px;border-left:2px solid #e0ecfa;padding:4px 9px;overflow-wrap:anywhere}\n.mm-script-steps li small{color:#6d8198;white-space:nowrap}\n.mm-settings button:focus-visible,.mm-settings textarea:focus-visible{outline:2px solid #1267be;outline-offset:2px}\n@media(max-width:690px){.mm-settings-layout{grid-template-columns:1fr}.mm-settings-menu{display:flex;overflow-x:auto;gap:6px}.mm-settings-nav{flex:none}.mm-settings-main{padding:11px}.mm-script-device-head small{max-width:100%}}\n\n/* One-room operational cockpit. Existing shared Premium shell and Hero unchanged. */\n.mm-floor-room-select{display:flex;align-items:end;gap:12px;flex-wrap:wrap;margin:0 0 12px}\n.mm-floor-location{align-self:center;color:#61758d;font-size:12px;font-weight:650}.mm-floor-filter{display:grid;gap:4px;font-size:11px;color:#61758d;font-weight:650;min-width:135px}\n.mm-floor-filter select{min-height:44px;padding:8px 10px;background:#fff;border:1px solid #d9e5f1;border-radius:9px;color:#1c466e;font:inherit;font-size:12px}\n.mm-floor-room-buttons{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}\n.mm-floor-room-buttons button{display:grid;gap:2px;text-align:left;min-height:44px;max-width:100%;padding:6px 10px;background:#fff;border:1px solid #d6e2ee;border-radius:9px;color:#295377;font:inherit;font-size:13px;cursor:pointer}\n.mm-floor-room-buttons button small{font-size:11px;font-weight:400;overflow-wrap:anywhere;color:inherit}\n.mm-floor-room-buttons button.active{background:#e8f3ff;border-color:#99c2ef;color:#0e5daa;font-weight:700}\n.mm-overview{container-name:mm-overview;container-type:inline-size}\n.mm-cockpit{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr) minmax(0,1fr);align-items:start;gap:10px}.mm-cockpit.mm-cockpit-device-only{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}\n/* Without a native remote, keep device actions visible instead of reserving a blank panel. */\n.mm-cockpit>.mm-surface,.mm-cockpit>.mm-cockpit-controls,.mm-cockpit-controls>.mm-focused-remote{min-width:0;margin:0}\n.mm-cockpit-activities,.mm-cockpit-devices{display:grid;gap:8px}\n.mm-cockpit h3{margin:0;font-size:14px;color:#1a3e64}\n.mm-cockpit-current{font-size:12px;color:#5d7891;margin:2px 0}\n.mm-cockpit-nowplaying{margin:4px 0;padding:8px;border-radius:8px;background:#f4f8fd;color:#345c7b;font-size:12px;overflow-wrap:break-word}\n.mm-cockpit-activity-list{display:grid;gap:6px}\n.mm-cockpit-activity .mm-activity{width:100%;min-height:44px;text-align:left}\n.mm-activity-primary{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:stretch}\n.mm-activity-primary .mm-activity-off{display:inline-flex;align-items:center;justify-content:center;\n  gap:4px;min-height:44px;padding:7px 10px;border:1px solid #cad8e6;border-radius:9px;\n  background:#fff;color:#345775;font:inherit;font-size:12px;font-weight:650;cursor:pointer}\n.mm-activity-primary .mm-activity-off ha-icon{--mdc-icon-size:18px}\n.mm-activity-primary .mm-activity-off:disabled{opacity:.5;cursor:not-allowed}\n.mm-activity-primary .mm-activity-off:focus-visible{outline:2px solid #176bc0;outline-offset:2px}\n.mm-cockpit-activity small{display:block;margin:4px 0 2px;font-size:11px}\n.mm-source-repair-hint{font-size:12px;line-height:1.45;color:#4d657f;overflow-wrap:break-word;margin:7px 0}\n.mm-source-repair{min-height:44px;padding:8px 12px;border:1px solid #b8d4ef;border-radius:9px;background:#f2f8ff;color:#125a9c;font:inherit;font-size:12px;font-weight:650;cursor:pointer}\n.mm-source-repair:focus-visible{outline:2px solid #176bc0;outline-offset:2px}\n.mm-cockpit-activities .mm-room-foot{margin-top:5px;flex-wrap:wrap}\n/* Optional logical Room Areas are sections, not extra rooms or fold walls. */\n.mm-device-room-area{display:grid;gap:8px;min-width:0}\n.mm-device-room-area h4{margin:5px 0 0;font-size:12px;color:#365f84}\n.mm-device-area-members{display:grid;gap:8px;min-width:0}\n.mm-activity-room-area{display:block;margin-top:2px;color:#687f97;font-size:10px}\n.mm-cockpit-device{margin:0!important;border:1px solid #e1eaf4;border-radius:9px;padding:7px 9px}\n.mm-cockpit-device-heading{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:9px;min-height:44px;color:#2d4e70}\n.mm-cockpit-device-heading span{display:flex;align-items:center;gap:7px;min-width:0}\n.mm-cockpit-device-heading b{font-size:12px;word-break:normal;overflow-wrap:break-word}\n.mm-cockpit-device-heading small{font-size:11px;white-space:normal;text-align:right}\n.mm-cockpit-device-details{border-top:1px solid #e7eef8;margin-top:5px}\n.mm-cockpit-device-details>summary{min-height:44px;display:flex;align-items:center;\n  font-size:11px;color:#365e84;cursor:pointer}\n.mm-device-basic{display:grid;gap:4px;margin-top:5px}\n.mm-device-basic-buttons{display:flex;gap:5px;align-items:center;flex-wrap:wrap}\n.mm-device-basic-buttons button{display:inline-flex;align-items:center;justify-content:center;\n  flex:1 1 70px;min-width:0;min-height:44px;gap:4px;padding:6px 8px;border:1px solid #c9dbea;\n  border-radius:8px;background:#f6faff;color:#245680;font:inherit;font-size:11px;\n  font-weight:650;cursor:pointer}\n.mm-device-basic-buttons button ha-icon{--mdc-icon-size:17px;flex:none}\n.mm-device-basic-buttons button:disabled{opacity:.5;cursor:not-allowed}\n.mm-device-basic-buttons button:focus-visible,\n.mm-device-basic select:focus-visible,.mm-device-basic input:focus-visible{\n  outline:2px solid #176bc0;outline-offset:2px}\n.mm-device-basic-source,.mm-device-basic-volume{display:grid;gap:4px;\n  min-width:0;font-size:11px;color:#4f6983}\n.mm-device-basic-source select{min-height:44px;width:100%;min-width:0;\n  border:1px solid #cbdbea;border-radius:8px;background:#fff;color:#245680;\n  padding:6px 8px;font:inherit}\n.mm-device-basic-volume input{width:100%;min-height:28px;accent-color:#2765a8}\n.mm-device-basic-audio{display:grid;gap:4px}\n.mm-device-basic small{color:#5e738a}\n.mm-cockpit-device-body{border-top:1px solid #e7eef8;margin-top:5px;padding-top:9px}\n.mm-cockpit-device-body small{font-size:11px;color:#60758e}\n.mm-cockpit-device-body button{min-height:44px}\n.mm-cockpit-diagnostics{margin-top:12px}\n.mm-remote-tabs{display:flex;gap:5px;flex-wrap:wrap;margin:4px 0 6px}\n.mm-remote-tabs button{min-height:44px;flex:1;border:1px solid #d6e4f1;border-radius:8px;background:#fff;font:inherit;font-size:12px;cursor:pointer}\n.mm-remote-tabs button[aria-pressed=true]{background:#e9f3ff;border-color:#9bc6ed;color:#1259a5;font-weight:700}\n.mm-remote-numbers{display:grid;grid-template-columns:repeat(3,minmax(44px,1fr));gap:6px;max-width:220px;margin:10px auto}\n.mm-remote-numbers button{min-height:44px;border:1px solid #d5e4f1;border-radius:9px;background:#fff;font:inherit;cursor:pointer}\n@media(max-width:700px){ .mm-floor-room-select{align-items:start;flex-direction:column}.mm-cockpit-device-heading{grid-template-columns:minmax(0,1fr) auto}.mm-cockpit-device-heading .mm-native-media-link{grid-column:1/-1;justify-self:start}}\n\n.mm-remote-text-input{display:flex;align-items:end;flex-wrap:wrap;gap:9px;padding:8px 0}\n.mm-remote-text-input label{display:grid;gap:5px;flex:1;min-width:165px;color:#627a94;font-size:12px}\n.mm-remote-text-input input{width:100%;min-height:44px;padding:8px 10px;background:#fff;color:#183a5c;border:1px solid #d6e4f1;border-radius:9px;font:inherit}\n.mm-remote-text-input button{min-height:44px;padding:9px 12px;background:#eaf3ff;color:#155da7;border:1px solid #a9cbed;border-radius:9px;font:inherit;cursor:pointer}\n\n/* User-first Insights: room/task truth, no synthetic KPI strip. */\n.mm-insights{container-type:inline-size;container-name:mm-insights}.mm-insights-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}@container mm-insights (max-width:760px){.mm-insights-list{grid-template-columns:minmax(0,1fr)}}\n.mm-insight{display:grid;gap:10px;min-width:0;align-content:start}\n.mm-insight-head{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}\n.mm-insight-head h3{margin:0;font-size:15px;color:#183d66}\n.mm-insight-head small{display:block;font-size:11px;color:#657d94;margin-top:2px}\n.mm-insight-state{font-size:11px;color:#566f87;border:1px solid #e3eaf2;border-radius:10px;padding:5px 8px;max-width:100%;overflow-wrap:anywhere}\n.mm-insight-attention .mm-insight-state{color:#8e4a16;border-color:#efd7bb;background:#fffbf4}\n.mm-insight-summary{margin:0;color:#3a5774;font-size:12px;line-height:1.5}\n.mm-insight-affected{display:flex;gap:7px;flex-wrap:wrap}\n.mm-insight-target{display:grid;gap:2px;min-width:145px;flex:1 1 180px;padding:9px 11px;border:1px solid #e0e9f4;border-radius:9px;background:#f8fbff}\n.mm-insight-target b{font-size:12px;color:#2a4d6e}\n.mm-insight-target span{font-size:11px;color:#526d84;overflow-wrap:anywhere}\n.mm-insight-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.mm-insight-actions button{display:inline-flex;gap:6px;align-items:center;min-height:44px;border:1px solid #cadced;border-radius:8px;background:#fff;color:#155b9c;font:inherit;font-size:12px;font-weight:600;padding:8px 12px;cursor:pointer}\n.mm-insight-actions button.mm-insight-fix{background:#ecf5ff}\n.mm-insight details{border-top:1px solid #e7edf5;padding-top:9px}\n.mm-insight details summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-size:12px;color:#355978;font-weight:600}\n.mm-insights button:focus-visible,.mm-insights summary:focus-visible{outline:2px solid #176bc0;outline-offset:2px}\n\n/* Activity editor: show automatic device readiness + user-authored actions. */\n.mm-script-automatic{display:flex;align-items:center;gap:7px;font-size:11px;color:#5f738c;padding:7px 11px}\n.mm-script-automatic ha-icon{--mdc-icon-size:16px}\n.mm-script-stop{border-top:1px solid #edf2f8;margin:0}\n.mm-script-stop summary{display:flex;align-items:center;min-height:44px;padding:6px 11px;color:#315b7f;font-size:12px;cursor:pointer}\n.mm-script-step{flex-wrap:wrap}\n.mm-script-step span{min-width:0;flex:1 1 170px}\n.mm-script-step small{flex:0 0 auto;max-width:100%;white-space:normal;text-align:right}\n\n/* Native Options Flow quick access from the exact configured device/step. */\n.mm-step-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;justify-content:flex-end}\n.mm-step-actions small{font-size:10px}\n.mm-script-device button:focus-visible{outline:2px solid #176bc0;outline-offset:2px}\n\n/* Favorite activities reuse the normal guarded start command, no second macro writer. */\n.mm-cockpit-activity .mm-favorite-star{--mdc-icon-size:15px;color:#c18a33;flex:none;margin-right:3px}\n\n/* Assigned activity buttons and shortcuts reuse the native room control flow. */\n.mm-activity-shortcuts{display:grid;gap:8px;margin:10px 0 0;padding:10px 0 0;border-top:1px solid #e4ecf5}\n.mm-activity-shortcuts>b{font-size:12px;color:#2b4e6f}\n.mm-activity-shortcuts .mm-native-buttons{display:flex;gap:5px;flex-wrap:wrap}\n.mm-activity-shortcuts button{min-height:44px;min-width:44px;padding:6px 11px;background:#f5f9ff;border:1px solid #cfe0f2;border-radius:9px;color:#175a9d;font:inherit;font-size:12px;font-weight:600;cursor:pointer}\n.mm-activity-shortcuts button:disabled{opacity:.5;cursor:not-allowed}\n.mm-activity-shortcuts button:focus-visible{outline:2px solid #176bc0;outline-offset:2px}\n\n/* Folded activity plan, one existing room scope, no duplicate Attention row. */\n.mm-cockpit-current small{display:block;margin-top:2px;color:#6d8092;font-size:11px}\n.mm-activity-plan{border:1px solid #e5ecf5;border-radius:8px;margin:4px 0}\n.mm-activity-plan summary{min-height:40px;padding:6px 10px;cursor:pointer;color:#426784;font-size:11px;display:flex;align-items:center}\n.mm-activity-plan ol{margin:2px 0 7px;padding:4px 10px 4px 23px;font-size:11px;color:#46637c}\n.mm-activity-plan li{display:grid;gap:2px;padding:4px 0;overflow-wrap:anywhere}\n.mm-activity-plan li span{color:#687d91}\n.mm-activity-plan summary:focus-visible{outline:2px solid #176bc0;outline-offset:2px}\n\n\n/* Multimedia Premium resident experience: one coherent action/button grammar.\n   Backend flags and native readback determine activity color/availability. */\n.mm-cockpit-activity-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}\n.mm-cockpit-activity-list .mm-activity-choice{display:flex;align-items:center;gap:9px;min-height:48px;\n  padding:8px 10px;border:1px solid #d5e0ed;background:#fff;border-radius:10px;\n  color:#234769;font:inherit;font-size:12px;font-weight:650;text-align:left;cursor:pointer;min-width:0}\n.mm-activity-choice ha-icon{--mdc-icon-size:21px;flex:none}\n.mm-activity-choice span{min-width:0;overflow-wrap:break-word}\n.mm-cockpit-activity-list .mm-activity-choice.active{background:#1c5e9c;color:#fff;border-color:#1c5e9c}\n.mm-cockpit-activity-list .mm-activity-choice:disabled{opacity:.53;cursor:not-allowed}\n.mm-cockpit-activity-list .mm-all-off{border-color:#cbd8e5;color:#5d3440;background:#f9fbfd}\n.mm-cockpit-activity-list .mm-all-off:not(:disabled):hover{background:#f8eef0;border-color:#c9aeb6}\n.mm-activity-choice:focus-visible,.mm-activity-repair:focus-visible,.mm-remote-command:focus-visible{outline:2px solid #176bc0;outline-offset:2px}\n.mm-activity-status{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:6px;\n  margin:4px 0 2px;font-size:11px;color:#586f88}\n.mm-activity-repair{display:inline-flex;gap:5px;align-items:center;min-height:40px;padding:5px 9px;\n  border:1px solid #e4cd9f;background:#fffbf2;border-radius:8px;color:#805920;\n  font:inherit;font-weight:650;font-size:11px;cursor:pointer}\n.mm-activity-repair ha-icon{--mdc-icon-size:17px}\n.mm-cockpit-activities .mm-activity-plan{border-top:1px solid #e0e8f1;margin-top:6px;padding-top:6px}\n.mm-cockpit-activities .mm-activity-plan summary{cursor:pointer;min-height:38px;font-size:11px;color:#37668d}\n.mm-cockpit-activities .mm-activity-plan li{font-size:11px;line-height:1.5;margin:4px 0}\n/* The active native media source is the centrepiece; one backend-owned\n   playback projection, no second player/metadata/command implementation. */\n.mm-now-playing{display:grid;gap:12px}\n.mm-media-head{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.mm-media-head h3{font-size:14px;margin:0}\n.mm-media-state{font-size:11px;color:#326b99;border:1px solid #d5e2f0;\n  border-radius:18px;padding:5px 10px;overflow-wrap:anywhere;text-align:right}\n.mm-media-stage{position:relative;isolation:isolate;display:grid;place-items:center;\n  width:100%;aspect-ratio:16/9;min-height:160px;max-height:340px;overflow:hidden;\n  border-radius:13px;background:linear-gradient(138deg,#263c53,#121f30 65%,#304963);\n  color:#cbd9eb}\n.mm-media-backdrop{position:absolute;inset:0;width:100%;height:100%;\n  object-fit:cover;filter:blur(22px) brightness(.52);transform:scale(1.08)}\n.mm-media-cover{position:relative;width:100%;height:100%;object-fit:contain;min-height:0;min-width:0}\n.mm-media-stage-video .mm-media-cover{object-fit:cover}\n.mm-media-stage-audio .mm-media-cover{width:auto;max-width:82%;max-height:94%;\n  height:auto;aspect-ratio:1/1;object-fit:contain;border-radius:8px;\n  box-shadow:0 8px 30px #08132280}\n.mm-media-copy{display:grid;gap:4px;min-width:0}\n.mm-media-copy strong{font-size:17px;line-height:1.3;overflow-wrap:break-word;color:#193d61}\n.mm-media-copy span{font-size:13px;color:#4d6681;overflow-wrap:break-word}\n.mm-media-copy small{font-size:11px;color:#607791;overflow-wrap:anywhere}\n.mm-media-progress{display:grid;gap:5px}\n.mm-media-progress progress{height:7px;width:100%;max-width:100%;accent-color:#266bae}\n.mm-media-progress span{font-size:10px;text-align:right;color:#70849a;font-variant-numeric:tabular-nums}\n.mm-media-transport{display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap}\n.mm-media-action{display:grid;place-items:center;width:46px;height:46px;padding:0;border:1px solid #d3e0ee;\n  background:#fff;border-radius:10px;color:#245b90;cursor:pointer;flex:none}\n.mm-media-action ha-icon{--mdc-icon-size:21px}\n.mm-media-action:focus-visible,.mm-media-volume input:focus-visible{outline:2px solid #176bc0;outline-offset:2px}\n.mm-media-audio{display:flex;align-items:center;gap:8px}\n.mm-media-volume{display:grid;gap:4px;flex:1;min-width:0;font-size:11px;color:#53708a}\n.mm-media-volume input{width:100%;accent-color:#296da7;min-height:28px}\n.mm-media-native{display:flex;justify-content:flex-end}\n@media(max-width:700px){.mm-media-stage{min-height:0;max-height:360px}\n  .mm-media-cover{max-height:360px} .mm-media-copy strong{font-size:16px}}\n.mm-cockpit-device-heading{grid-template-columns:minmax(0,1fr) auto;gap:6px 8px}\n.mm-cockpit-device>.mm-native-media-link{margin-top:5px;max-width:100%;overflow-wrap:anywhere}\n.mm-device-nowplaying{display:flex;align-items:start;gap:8px;padding:8px;border-radius:8px;\n  background:#f4f8fc;font-size:11px;color:#315879;min-width:0}\n.mm-device-nowplaying ha-icon{--mdc-icon-size:19px;flex:none}\n.mm-device-nowplaying span{display:grid;gap:2px;min-width:0}\n.mm-device-nowplaying b{overflow-wrap:break-word}\n.mm-device-nowplaying small{color:#657c91}\n.mm-remote-command{display:grid;place-items:center;min-width:44px;min-height:44px;\n  border:1px solid #cfddeb;border-radius:9px;background:#f8fbfe;color:#1f527f;\n  font:inherit;font-weight:650;font-size:11px;cursor:pointer}\n.mm-remote-command ha-icon{--mdc-icon-size:22px}\n.mm-remote-command span{padding:0 4px;overflow-wrap:break-word;text-align:center}\n.mm-remote-navigation .mm-remote-command{width:100%;height:100%}\n.mm-remote-numbers .mm-remote-command{min-width:0;width:100%}\n.mm-native-buttons .mm-remote-command{min-width:44px}\n.mm-remote-command:hover:not(:disabled),.mm-media-action:hover:not(:disabled){background:#e8f3ff}\n@media(max-width:880px){.mm-cockpit{grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr)}\n  .mm-cockpit-devices{grid-column:1/-1}.mm-cockpit-device-only .mm-cockpit-devices{grid-column:auto}}\n@media(max-width:700px){.mm-cockpit{grid-template-columns:minmax(0,1fr)}.mm-cockpit.mm-cockpit-device-only{grid-template-columns:minmax(0,1fr)}\n  .mm-cockpit-devices{grid-column:auto}.mm-media-identity{grid-template-columns:76px minmax(0,1fr)}\n  .mm-media-artwork{width:76px;height:76px}.mm-cockpit-activity-list{grid-template-columns:repeat(2,minmax(0,1fr))}}\n\n/* The HA sidebar and dashboard grid change the actual card width independently\n   of the viewport. Container queries override the older browser fallback. */\n@container mm-overview (min-width:700px){\n  .mm-cockpit{grid-template-columns:minmax(0,1fr) minmax(0,1.25fr) minmax(0,1fr)}\n  .mm-cockpit-devices{grid-column:auto}\n  .mm-cockpit.mm-cockpit-device-only{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}\n}\n@container mm-overview (min-width:480px) and (max-width:699px){\n  .mm-cockpit{grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr)}\n  .mm-cockpit-devices{grid-column:1/-1}\n  .mm-cockpit.mm-cockpit-device-only{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}\n  .mm-cockpit-device-only .mm-cockpit-devices{grid-column:auto}\n}\n@container mm-overview (max-width:479px){\n  .mm-cockpit{grid-template-columns:minmax(0,1fr)}\n  .mm-cockpit.mm-cockpit-device-only{grid-template-columns:minmax(0,1fr)}\n  .mm-cockpit-devices{grid-column:auto}\n}\n.mm-activity-device-stage{display:grid;gap:8px}\n.mm-device-choice{display:flex;align-items:center;gap:10px;min-height:56px;padding:9px 12px;\n border:1px solid #e1e8f1;border-radius:9px;color:#345876}\n.mm-device-choice.selected{border-color:#b1d0ed;background:#f5faff}\n.mm-device-choice ha-icon{--mdc-icon-size:21px;color:#28699f;flex:none}\n.mm-device-choice span{display:grid;gap:3px;min-width:0;flex:1}\n.mm-device-choice b{font-size:12px;overflow-wrap:break-word}\n.mm-device-choice small{font-size:11px;color:#678097;overflow-wrap:break-word}\n/* Native step outcomes from the latest backend attempt, not frontend estimates. */\n.mm-step-trace{margin:10px 0 3px;padding:8px 10px;border:1px solid #d7e3ef;\n  border-radius:9px;background:#f8fbff;color:#355c7e}\n.mm-step-trace summary{min-height:38px;display:list-item;cursor:pointer;\n  font-size:12px;font-weight:650}\n.mm-step-trace ol{padding-left:20px;display:grid;gap:6px;margin:8px 0}\n.mm-step-trace li{font-size:11px;line-height:1.45;overflow-wrap:break-word}\n.mm-step-trace-action{display:block;color:#3e607c}\n.mm-step-trace-result{display:block;color:#6b8298}\n.mm-step-trace .mm-room-error{color:#a04242}\n\n\n/* The only iPad whole-home editor is the existing HA Options Flow session. */\n.mm-settings-primary-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}\n.mm-settings-configure-all,.mm-whole-home-save{display:inline-flex;align-items:center;\n  justify-content:center;gap:9px;min-height:48px;padding:10px 15px;\n  border:1px solid #1d629e;background:#1d629e;color:#fff;border-radius:10px;\n  font:inherit;font-size:13px;font-weight:700;cursor:pointer}\n.mm-settings-configure-all ha-icon,.mm-whole-home-save ha-icon{--mdc-icon-size:21px}\n.mm-settings-configure-all:disabled{opacity:.55;cursor:not-allowed}\n.mm-settings-configure-all:focus-visible,.mm-whole-home button:focus-visible{\n  outline:3px solid #2d81d3;outline-offset:2px}\n.mm-whole-home{display:grid;gap:15px;min-width:0}\n.mm-whole-home-head{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start;\n  justify-content:space-between}\n.mm-whole-home-head h3{margin:0 0 4px;font-size:19px}\n.mm-whole-home-head p{font-size:12px;color:#617b91;max-width:550px}\n.mm-whole-home-unsaved{padding:6px 9px;border-radius:8px;background:#fff8e9;\n  border:1px solid #e7d3a9;color:#946521;font-size:11px;font-weight:650}\n.mm-whole-home-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n.mm-whole-home-group{min-width:0;padding:12px;border:1px solid #dae4ee;\n  border-radius:11px;background:#fbfdff;display:flex;flex-direction:column;gap:10px}\n.mm-whole-home-group header{display:flex;align-items:center;gap:9px}\n.mm-whole-home-group header ha-icon{--mdc-icon-size:23px;color:#245e96}\n.mm-whole-home-group h4,.mm-whole-home-summary h4{font-size:13px;margin:0;color:#1d456c}\n.mm-whole-home-choices{display:grid;gap:6px}\n.mm-whole-home-choices button{display:flex;align-items:center;text-align:left;min-height:44px;\n  padding:9px 11px;border:1px solid #ccdcec;border-radius:9px;background:#fff;\n  color:#254b71;font:inherit;font-size:12px;cursor:pointer;overflow-wrap:anywhere}\n.mm-whole-home-choices button:hover{background:#eef6fe}\n.mm-whole-home-summary{padding:12px;border:1px solid #e0e8f2;border-radius:10px;\n  background:#f7fafd;min-width:0}\n.mm-whole-home-summary pre{font:inherit;font-size:12px;line-height:1.55;\n  color:#456480;white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0 0}\n.mm-whole-home-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px}\n.mm-whole-home-actions>button:last-child{min-height:44px;padding:9px 14px;\n  border:1px solid #d1dfec;background:#fff;color:#456580;border-radius:9px;\n  font:inherit;cursor:pointer}\n.mm-device-power-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;min-width:0}\n.mm-device-power{display:inline-flex;gap:7px;align-items:center;justify-content:center;\n  min-height:44px;min-width:86px;border-radius:9px;border:1px solid #a3c5e7;\n  padding:8px 11px;background:#edf5ff;color:#1f629a;font:inherit;font-weight:700;\n  cursor:pointer}\n.mm-device-power ha-icon{--mdc-icon-size:21px}\n.mm-device-power:disabled{background:#f5f7fa;border-color:#dbe2ea;color:#8190a0;\n  opacity:1;cursor:not-allowed}\n.mm-device-power-reason{font-size:11px;color:#8b5360;overflow-wrap:anywhere}\n.mm-device-power-row .mm-source-repair{min-height:40px;padding:7px 9px}\n@media(max-width:1120px){\n  .mm-whole-home-groups{grid-template-columns:repeat(2,minmax(0,1fr))}\n}\n@media(max-width:760px){\n  .mm-whole-home-groups{grid-template-columns:minmax(0,1fr)}\n  .mm-settings-primary-actions{width:100%}\n  .mm-settings-configure-all{flex:1}\n}\n\n\n/* One editable iPad Home Assistant Options Flow draft. No secondary writer. */\n.mm-wh-editor{display:grid;gap:10px;min-width:0;width:100%}\n.mm-wh-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}\n.mm-wh-header h2{margin:0;font-size:20px;color:#153e62}\n.mm-wh-header p{font-size:12px;color:#5f7994}\n.mm-wh-draft{border:1px solid #c8d9ea;border-radius:9px;padding:7px 10px;\n  background:#f0f7ff;color:#2e638f;font-weight:650;font-size:11px}\n.mm-wh-tabs{display:grid;grid-template-columns:repeat(var(--mm-wh-tab-count,3),minmax(0,1fr));gap:6px}\n.mm-wh-tabs button{display:flex;justify-content:center;align-items:center;gap:8px;\n  min-height:44px;padding:6px 8px;border:1px solid #d2deeb;border-radius:9px;\n  background:#fff;color:#315c80;font-size:12px;font-weight:700;cursor:pointer}\n.mm-wh-tabs button[aria-pressed=\"true\"]{background:#e8f2ff;color:#185d9a;border-color:#a7c7ec}\n.mm-wh-tabs ha-icon{--mdc-icon-size:20px}\n.mm-wh-grid{display:grid;grid-template-columns:minmax(180px,.75fr) minmax(0,1.9fr);gap:8px}\n.mm-wh-panel{display:grid;align-content:start;gap:7px;min-width:0;padding:10px;\n  border:1px solid #e0e8f1;border-radius:11px;background:#fbfdff}\n.mm-wh-panel h4,.mm-wh-steps h4{margin:3px 0 1px;color:#244c74;font-size:13px}\n.mm-wh-panel h4 small{font-size:10px;font-weight:500;color:#607c96}\n.mm-wh-room-areas{padding:9px 10px;border:1px solid #d6e4f1;border-radius:9px;background:#fff;\n  min-width:0;display:grid;gap:8px}\n.mm-wh-room-areas>summary{cursor:pointer;min-height:40px;padding:7px 0;font-size:12px;\n  font-weight:700;color:#315d81}\n.mm-wh-room-areas .mm-wh-area{display:grid;grid-template-columns:minmax(0,1fr) auto;\n  align-items:end;gap:9px;border-top:1px solid #e4ebf4;padding-top:9px}\n@media(max-width:700px){.mm-wh-room-areas .mm-wh-area{grid-template-columns:1fr}}\n\n.mm-wh-panel label{display:grid;gap:3px;min-width:0;color:#36516b;font-weight:600;font-size:12px}\n.mm-wh-panel label.mm-wh-check{display:flex;align-items:center;gap:8px;min-height:35px}\n.mm-wh-panel input:not([type=checkbox]),.mm-wh-panel select,.mm-wh-roomselect select{\n  width:100%;min-width:0;box-sizing:border-box;min-height:44px;padding:8px 10px;\n  border:1px solid #cbdcec;border-radius:9px;background:#fff;color:#244969;font:inherit;font-size:13px}\n.mm-wh-panel input[type=checkbox]{min-width:20px;min-height:20px;accent-color:#1e6caf}\n.mm-wh-panel button:not([aria-pressed]),.mm-wh-footer button{\n  min-height:44px;padding:9px 12px;border:1px solid #b6d1eb;border-radius:9px;\n  background:#edf5ff;color:#1d578a;font-size:12px;font-weight:650;cursor:pointer}\n.mm-wh-panel button.danger{border-color:#e3c4c4;background:#fff8f8;color:#994546}\n.mm-wh-panel button:disabled{opacity:.58;cursor:not-allowed}\n.mm-wh-panel small{font-size:12px;color:#526b83;overflow-wrap:anywhere}\n.mm-wh-list{display:flex;flex-wrap:wrap;gap:7px}\n.mm-wh-list button{min-height:44px;max-width:100%;padding:8px 11px;border-radius:9px;\n  border:1px solid #cbdbeb;background:#fff;color:#28537c;font-size:12px;\n  text-align:left;overflow-wrap:anywhere;cursor:pointer}\n.mm-wh-list button[aria-pressed=\"true\"]{border-color:#6fa6de;background:#eaf4ff;color:#174f86}\n.mm-wh-cast{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}\n.mm-wh-steps{display:grid;gap:8px;padding:9px;border-top:1px solid #e0e8f1}\n.mm-wh-step{display:grid;grid-template-columns:28px repeat(2,minmax(120px,1fr));\n  gap:8px;padding:12px;border:1px solid #dce7f0;background:#fff;border-radius:9px}\n.mm-wh-step strong{display:grid;place-items:center;width:27px;height:27px;\n  border-radius:50%;background:#e5f2ff;color:#18578d;font-size:12px}\n.mm-wh-step-actions{display:flex;align-items:center;justify-content:flex-end;gap:5px}\n.mm-wh-step-actions button{min-height:44px;min-width:44px}\n.mm-wh-roomselect{display:flex;align-items:center;gap:8px}\n.mm-wh-roomselect label{display:flex;align-items:center;gap:9px;flex-wrap:wrap;\n  color:#315877;font-size:12px;font-weight:650}\n.mm-wh-footer{display:flex;align-items:center;justify-content:flex-end;gap:10px;\n  flex-wrap:wrap;border-top:1px solid #dde7f0;padding-top:12px}\n.mm-wh-footer span{margin-right:auto;font-size:11px;color:#6b8297}\n.mm-wh-footer .mm-wh-save{background:#1c609e;border-color:#1c609e;color:#fff}\n.mm-wh-editor button:focus-visible,.mm-wh-editor input:focus-visible,.mm-wh-editor select:focus-visible{\n  outline:2px solid #176bc0;outline-offset:2px}\n@media(max-width:720px){\n  .mm-wh-grid{grid-template-columns:minmax(0,1fr)}\n  .mm-wh-step{grid-template-columns:26px repeat(2,minmax(0,1fr))}\n}\n@media(max-width:600px){\n  .mm-wh-tabs button{font-size:11px;gap:4px}\n  .mm-wh-tabs ha-icon{--mdc-icon-size:17px}\n  .mm-wh-cast{grid-template-columns:minmax(0,1fr)}\n  .mm-wh-step{grid-template-columns:26px minmax(0,1fr)}\n  .mm-wh-step label{grid-column:2}\n  .mm-wh-step-actions{grid-column:1/-1}\n}\n\n/* Dedicated native-discovery workspace reuses the single HA Options Flow. */\n.mm-wh-discovery{grid-template-columns:minmax(0,2.1fr) minmax(230px,1fr)}\n.mm-wh-searchfilters{display:grid;grid-template-columns:minmax(0,1.5fr) repeat(2,minmax(0,1fr));gap:8px;align-items:end}\n.mm-wh-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}\n.mm-wh-heading h4{margin:0}\n.mm-wh-heading p{font-size:12px;color:#617b95}\n.mm-wh-tablewrap{overflow-x:auto;min-width:0;max-width:100%;border:1px solid #d9e5f1;border-radius:10px}\n.mm-wh-table{border-collapse:collapse;width:100%;min-width:650px;font-size:11px}\n.mm-wh-table th{background:#f1f6fc;text-align:left;color:#385c78;font-weight:700;padding:9px 8px}\n.mm-wh-table td{padding:9px 8px;border-top:1px solid #e4edf6;vertical-align:middle;color:#365a78}\n.mm-wh-table td button{min-height:36px!important;text-align:left}\n.mm-wh-table td small{display:block;font-size:10px;color:#67829e}\n.mm-wh-table tr.mm-wh-rowactive{background:#e9f3ff}\n.mm-wh-bulk{display:flex;align-items:end;gap:9px;flex-wrap:wrap;padding:10px;\n  background:#f1f6fc;border:1px solid #d8e6f3;border-radius:10px}\n.mm-wh-bulk label{flex:1;min-width:170px}\n.mm-wh-bulk strong{font-size:12px}\n.mm-wh-detail{min-height:250px}\n.mm-wh-native-link{display:inline-flex;align-items:center;min-height:40px;padding:7px 12px;\n  color:#185e99;font-size:12px;font-weight:700;border:1px solid #bcd5ef;border-radius:9px;\n  text-decoration:none;background:#f2f7ff}\n@media(max-width:1050px){.mm-wh-discovery{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:700px){.mm-wh-searchfilters{grid-template-columns:1fr}\n  .mm-wh-table{min-width:600px}.mm-wh-bulk{align-items:stretch}.mm-wh-bulk label{width:100%}}\n\n.mm-wh-floor-group{display:grid;gap:7px;padding:9px;background:#f6f9fd;border:1px solid #d9e7f3;border-radius:10px}\n.mm-wh-floor-group>strong{font-size:12px;color:#254e74}\n\n\n/* Multimedia resident cockpit: quiet, compact object-first iPad presentation.\n   No new navigation tier or alternate control implementation. */\n.mm-shell .rhiUxModuleTabs{grid-template-columns:repeat(4,minmax(0,1fr))}\n.mm-cockpit-activity-list{grid-template-columns:minmax(0,1fr)}\n.mm-cockpit-activity-list .mm-activity-choice{min-height:44px}\n.mm-cockpit-activity-list .mm-activity-choice span{overflow-wrap:normal;word-break:normal;hyphens:none}\n.mm-room-binding-notice{display:flex;align-items:center;gap:8px;flex-wrap:wrap;\n  padding:8px 9px;border:1px solid #dce7f0;border-radius:9px;background:#f6f9fc;\n  color:#385d77;font-size:11px;line-height:1.4}\n.mm-room-binding-notice>ha-icon{--mdc-icon-size:18px;flex:none}\n.mm-room-binding-notice>span{flex:1 1 130px;min-width:0}\n.mm-room-binding-notice .mm-source-repair{min-height:40px;padding:6px 9px}\n.mm-cockpit-device{padding:7px 8px}\n.mm-cockpit-device-heading{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;min-height:44px}\n.mm-cockpit-device-heading>span{min-width:0;align-items:center}\n.mm-cockpit-device-heading .mm-device-art{width:36px;height:36px;border-radius:8px}\n.mm-cockpit-device-heading .mm-device-art ha-icon{--mdc-icon-size:21px}\n.mm-cockpit-device-heading b{line-height:1.3;overflow-wrap:normal;word-break:normal;\n  display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}\n.mm-cockpit-device-state{font-size:10px;color:#657d92;white-space:normal;text-align:left;\n  max-width:100%;flex:0 1 auto}\n.mm-cockpit-device-details{margin-top:5px}\n.mm-cockpit-device-details>summary{min-height:44px}\n.mm-cockpit-device .mm-device-basic{margin-top:5px}\n.mm-device-native-fallback{display:flex;align-items:center;flex-wrap:wrap;margin-top:4px}\n.mm-device-native-fallback .mm-native-media-link{font-size:11px;min-height:40px;padding:5px 8px}\n.mm-now-playing-blocked .mm-media-copy strong{font-size:14px}\n@media(max-width:700px){\n  .mm-cockpit-activity-list{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .mm-cockpit-activity-list .mm-activity-choice span{overflow-wrap:normal;word-break:normal}\n  .mm-shell .rhiUxModuleTabs{grid-template-columns:repeat(4,minmax(0,1fr))}\n}\n@media(max-width:430px){\n  .mm-shell .rhiUxModuleTab{font-size:11px;padding:7px 4px}\n  .mm-cockpit-device-heading>span{flex-basis:125px}\n}\n\n/* Text is engineering evidence, not a screenshot-only control. */\n.mm-options-editor textarea,.mm-wh-expert textarea,.mm-selectable,.mm-selectable textarea,.mm-options-description{user-select:text;-webkit-user-select:text;-webkit-touch-callout:default}\n[data-mm-diagnostics-text],[data-mm-copy-fallback]{width:100%;box-sizing:border-box;min-height:120px;font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre;overflow:auto}\n\n/* Only explicitly supported native held keys intercept a touch callout. */\n.mm-remote-command[data-native-hold=\"true\"]{touch-action:manipulation;-webkit-touch-callout:none;user-select:none}\n.mm-remote-timed label{display:block;margin:6px 0}.mm-remote-timed select{margin-inline-start:8px}\n\n.mm-media-observed{border-top:1px solid #e1eaf4;padding-top:8px;font-size:12px;color:#4d6681}.mm-media-observed p{margin:5px 0;overflow-wrap:anywhere}\n\n/* Compact ordinary Settings: optional creation and technical details on demand. */\n.mm-wh-panel details>summary{min-height:44px;display:flex;align-items:center}\n.mm-wh-edit-section{display:grid;gap:6px;min-width:0;border-top:1px solid var(--rhi-color-line,#e1e7ed);padding:8px 0 2px}.mm-wh-edit-section>h4{margin:0;font-size:13px}.mm-wh-edit-section .mm-wh-step-actions{flex-wrap:wrap}.mm-wh-edit-section .mm-wh-step-actions button{min-height:44px}\n.mm-wh-add-room[open]>label{margin:6px 0}\n.mm-wh-device-line{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;border-bottom:1px solid #e4edf6}\n.mm-wh-device-line>span{min-width:0;overflow-wrap:anywhere;font-size:13px}\n.mm-wh-device-line>button{flex:none}\n.mm-wh-panel h4 small{display:block;font-size:12px;margin-top:3px}\n.mm-wh-editor .mm-wh-panel details{margin-top:2px}\n.mm-wh-footer{position:sticky;bottom:0;z-index:2;background:#fff;padding:8px 0;gap:8px}\n@media(max-width:480px){.mm-wh-device-line{flex-wrap:wrap}.mm-wh-footer span{flex:1 1 100%}}\n\n.mm-settings-launch{display:grid;gap:6px;max-width:680px}\n.mm-settings-launch button{display:grid;grid-template-columns:24px minmax(0,1fr) 20px;align-items:center;gap:10px;text-align:left;min-height:56px;padding:9px 12px;border:1px solid #dce7f0;background:#fff;color:#244969;border-radius:9px;cursor:pointer}\n.mm-settings-launch button span{display:grid;gap:3px}.mm-settings-launch button strong{font-size:14px}.mm-settings-launch button small{font-size:12px;color:#526b83}\n.mm-settings-advanced{margin-top:12px}.mm-settings-advanced summary{min-height:44px;cursor:pointer;display:flex;align-items:center}.mm-settings-advanced button{min-height:44px}\n.mm-wh-catalog-list{display:grid;grid-template-columns:minmax(0,1fr);gap:4px}.mm-wh-catalog-list button{display:grid;gap:2px;width:100%;min-height:44px;padding:6px 9px}.mm-wh-catalog-list button small{font-weight:400}\n.mm-wh-panel label.mm-wh-check{min-height:44px}.mm-wh-footer span{font-size:12px;color:#526b83}\n\n.mm-compact-page-title{font-size:17px;line-height:1.3;margin:8px 0 4px;color:var(--primary-text-color,#244969)}\n\n/* Shared four-tab layout: use the card's available width, not viewport assumptions. */\n.mm-cockpit-controls{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-content:start}\n.mm-cockpit-controls>.mm-surface,.mm-cockpit-controls>.mm-cockpit-remote-fold{box-sizing:border-box;width:100%;margin:0;min-width:0}\n.mm-cockpit-device-heading b{overflow-wrap:anywhere}\n.mm-cockpit-device-state{text-align:right;max-width:110px}\n.mm-cockpit .mm-device-basic-buttons{justify-content:flex-start;align-items:stretch}\n.mm-cockpit .mm-device-basic-buttons button{flex:0 1 auto;min-width:68px;min-height:44px}\n.mm-insight-actions{justify-content:flex-start;align-items:center}\n.mm-insight-actions button{justify-content:center;max-width:100%;overflow-wrap:anywhere}\n.mm-insight-target{min-width:0;overflow-wrap:anywhere}\n.mm-wh-editor{box-sizing:border-box;container-type:inline-size;container-name:mm-editor;grid-template-columns:minmax(0,1fr)}\n.mm-wh-grid,.mm-wh-panel,.mm-wh-tablewrap,.mm-wh-expert{min-width:0;max-width:100%;box-sizing:border-box}\n.mm-wh-panel input:not([type=checkbox]),.mm-wh-panel select,.mm-wh-roomselect select,.mm-wh-global input:not([type=checkbox]){box-sizing:border-box;max-width:100%;min-width:0}\n.mm-wh-global{display:flex;gap:12px;flex-wrap:wrap;align-items:end;margin:8px 0}\n.mm-wh-global label{display:grid;gap:4px;min-width:0;font-size:12px}\n.mm-wh-global label.mm-wh-check{display:flex;align-items:center;min-height:44px}\n.mm-wh-global input:not([type=checkbox]){min-height:44px;padding:8px;border:1px solid #c8d8e9;border-radius:9px;font:inherit;color:#183654;background:#fff}\n.mm-wh-expert textarea[data-wh-raw]{display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;min-height:280px;height:clamp(280px,50vh,600px);padding:12px;border:1px solid #c8d8e9;border-radius:9px;background:#fff;color:#183654;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:13px;line-height:1.55;white-space:pre;overflow:auto;resize:vertical;tab-size:2}\n.mm-wh-expert textarea:focus-visible{outline:2px solid #1267be;outline-offset:2px}\n.mm-wh-expert button,.mm-wh-editor .mm-room-error button{min-height:44px;border:1px solid #c9dbef;border-radius:9px;padding:7px 10px;color:#205c99;background:#f8fbff;font:inherit;font-size:12px;cursor:pointer}\n.mm-wh-editor .mm-wh-issue-row{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}\n.mm-wh-issue-row>span{min-width:0;overflow-wrap:anywhere;flex:1}\n.mm-wh-issue-row>button{flex:none}\n.mm-wh-table td button{min-height:44px!important}\n@container mm-editor (max-width:700px){.mm-wh-grid,.mm-wh-discovery,.mm-wh-searchfilters{grid-template-columns:minmax(0,1fr)}.mm-wh-global{align-items:stretch}.mm-wh-bulk label{min-width:0}.mm-wh-step{grid-template-columns:26px minmax(0,1fr)}.mm-wh-step label{grid-column:2}.mm-wh-step-actions{grid-column:1/-1;flex-wrap:wrap}}\n\n.mm-floor-room-buttons{align-items:stretch}.mm-floor-room-buttons button{min-height:44px}\n.mm-wh-heading .mm-wh-step-actions{justify-content:flex-start;flex-wrap:wrap}\n.mm-wh-searchfilters label{min-width:0}\n.mm-wh-searchfilters input,.mm-wh-searchfilters select{width:100%;min-width:0}\n.mm-wh-detail{min-height:0;align-content:start}\n.mm-insight-actions>details{max-width:100%;min-width:0}\n\n/* Explicit readable status and compact native remote modes, same cockpit. */\n.mm-activity-inline-state{display:block;font-size:10px;font-weight:500;line-height:1.2;margin-top:3px;color:inherit;opacity:.92}\n.mm-cockpit-activity-list .mm-activity-choice:disabled{opacity:1;color:#586b7c;background:#f4f6f8}\n.mm-cockpit-device-state[data-device-state]::before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;background:#8593a0}\n.mm-cockpit-device-state[data-device-state=\"active\"]::before{background:#21865d}\n.mm-cockpit-device-state[data-device-state=\"attention\"]::before{background:#b77622}\n.mm-remote-minimal{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px}\n.mm-remote-minimal .mm-remote-auxiliary{max-width:180px}\n\n/* Native volume steps and mute stay in the central Player on narrow cards. */\n.mm-media-audio{flex-wrap:wrap}.mm-media-audio .mm-media-volume{flex:1 1 100%;min-width:0}\n.mm-media-audio .mm-media-action{flex:0 0 46px}\n\n/* Native artwork is a real transport surface, never a fake media card. */\n.mm-media-graphic-action{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}\n.mm-media-graphic-action .mm-media-action{pointer-events:auto;width:64px;height:64px;border-radius:50%;border:1px solid #ffffffbd;background:#152b40cc;color:#fff;box-shadow:0 2px 16px #07172966}\n.mm-media-graphic-action .mm-media-action ha-icon{--mdc-icon-size:31px}\n.mm-media-graphic-action .mm-media-action:hover:not(:disabled){background:#152b40ef;color:#fff}\n.mm-media-graphic-action .mm-media-action:focus-visible{outline:2px solid #fff;outline-offset:3px}\n.mm-numeric-slot{min-width:0}.mm-numeric-slot .mm-remote-command{width:100%}\n";
// RHI UX Core 1.6.3 — build-time presentation primitives only.
// No domain semantics or Home Assistant contract/entity knowledge belongs here.
const RHI_UX_CORE_VERSION = "1.6.4";
const RHI_UX_COMPANY_LOGO_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"75 116 1624 688\" role=\"img\" aria-labelledby=\"title desc\">\n<title id=\"title\">Robotix.be</title>\n<desc id=\"desc\">DomotiX · Network · Security</desc>\n<path fill=\"#0B4C86\" fill-rule=\"evenodd\" d=\"M536,549 L516,554 L512,556 L501,558 L497,560 L497,609 L512,608 L513,607 L525,606 L537,603 L537,551ZM1698,698 L1696,696 L1692,695 L1678,695 L1677,694 L1658,694 L1657,693 L1638,693 L1637,692 L1618,692 L1617,691 L1573,690 L1572,689 L1552,689 L1551,688 L1524,688 L1523,687 L1494,687 L1493,686 L1447,685 L1446,684 L1441,684 L1440,683 L1441,682 L1440,679 L1440,636 L1419,633 L1418,632 L1397,630 L1396,629 L1381,628 L1380,627 L1364,625 L1362,623 L1362,542 L1360,539 L1334,531 L1327,530 L1313,525 L1310,525 L1293,519 L1262,511 L1255,508 L1245,506 L1211,495 L1201,493 L1175,484 L1172,484 L1148,476 L1145,476 L1122,468 L1115,467 L1092,459 L1085,458 L1076,454 L1059,450 L1049,446 L1036,443 L1033,441 L1030,441 L1013,435 L1006,434 L997,430 L987,428 L964,420 L957,419 L944,414 L941,414 L928,409 L925,409 L909,403 L906,403 L890,397 L887,397 L867,404 L857,406 L848,410 L832,414 L819,419 L809,421 L784,430 L781,430 L771,434 L761,436 L752,440 L749,440 L721,450 L714,451 L683,462 L680,462 L639,476 L623,480 L620,482 L614,483 L601,488 L598,488 L595,490 L583,493 L573,497 L563,496 L562,495 L554,495 L547,499 L538,508 L343,571 L342,572 L342,638 L338,640 L332,640 L321,643 L315,643 L314,644 L309,644 L301,646 L300,648 L300,683 L296,685 L252,686 L251,687 L231,687 L230,688 L210,688 L209,689 L191,689 L190,690 L170,690 L169,691 L152,691 L151,692 L135,692 L134,693 L82,695 L81,696 L77,696 L76,700 L78,701 L121,701 L122,702 L299,704 L300,705 L300,729 L302,732 L306,733 L315,733 L316,734 L334,735 L335,736 L360,738 L361,739 L371,739 L372,740 L380,740 L381,741 L400,742 L401,743 L408,743 L409,744 L417,744 L418,745 L427,745 L428,746 L436,746 L437,747 L453,748 L454,749 L472,750 L473,751 L489,752 L490,753 L514,755 L515,756 L522,756 L523,757 L558,760 L559,761 L591,764 L599,766 L607,766 L608,767 L625,768 L632,770 L657,772 L665,774 L691,776 L692,777 L698,777 L706,779 L713,779 L714,780 L721,780 L729,782 L752,784 L753,785 L765,786 L766,787 L781,788 L789,790 L812,792 L813,793 L819,793 L820,794 L826,794 L827,795 L833,795 L841,797 L848,797 L849,798 L855,798 L856,799 L862,799 L870,801 L884,802 L885,801 L906,799 L907,798 L913,798 L914,797 L920,797 L921,796 L927,796 L928,795 L934,795 L935,794 L941,794 L942,793 L948,793 L949,792 L955,792 L956,791 L962,791 L970,789 L985,788 L986,787 L992,787 L999,785 L1006,785 L1007,784 L1035,781 L1036,780 L1042,780 L1050,778 L1057,778 L1058,777 L1065,777 L1066,776 L1072,776 L1080,774 L1103,772 L1104,771 L1112,771 L1113,770 L1127,769 L1128,768 L1149,766 L1150,765 L1157,765 L1165,763 L1173,763 L1174,762 L1190,761 L1191,760 L1205,759 L1213,757 L1223,757 L1224,756 L1256,753 L1257,752 L1264,752 L1265,751 L1272,751 L1273,750 L1316,746 L1324,744 L1332,744 L1333,743 L1341,743 L1342,742 L1350,742 L1351,741 L1359,741 L1360,740 L1369,740 L1370,739 L1378,739 L1379,738 L1387,738 L1388,737 L1398,737 L1399,736 L1416,735 L1417,734 L1424,734 L1425,733 L1434,733 L1440,731 L1440,708 L1441,707 L1440,706 L1442,704 L1513,704 L1514,703 L1524,703 L1527,704 L1528,703 L1657,702 L1658,701 L1695,701ZM1408,720 L1404,722 L1400,721 L1400,652 L1399,651 L1384,649 L1383,648 L1377,648 L1376,647 L1369,647 L1368,646 L1349,644 L1349,726 L1348,727 L1341,727 L1340,728 L1333,728 L1332,729 L1314,730 L1313,729 L1313,640 L1307,638 L1278,635 L1277,634 L1271,634 L1263,632 L1224,628 L1224,738 L1222,740 L1189,743 L1188,744 L1180,744 L1179,745 L1171,745 L1170,746 L1163,746 L1162,747 L1139,749 L1138,750 L1131,750 L1130,751 L1122,751 L1121,752 L1114,752 L1113,753 L1096,754 L1095,753 L1095,611 L1071,608 L1070,607 L1048,605 L1047,604 L1040,604 L1039,603 L1033,603 L1032,602 L1026,602 L1025,601 L1019,601 L1011,599 L1003,599 L995,597 L972,595 L971,594 L959,593 L958,592 L954,592 L953,593 L953,772 L951,774 L937,775 L936,776 L908,779 L900,781 L893,781 L885,783 L877,783 L876,782 L862,781 L861,780 L855,780 L847,778 L840,778 L839,777 L817,775 L816,774 L807,774 L806,773 L800,773 L799,772 L793,772 L785,770 L778,770 L777,769 L770,769 L769,768 L762,768 L761,767 L739,765 L738,764 L730,764 L729,763 L729,606 L714,607 L706,609 L676,612 L675,613 L661,614 L660,615 L646,616 L645,617 L631,618 L630,619 L623,619 L622,620 L622,750 L621,751 L588,748 L587,747 L571,746 L570,745 L562,745 L561,744 L552,744 L551,743 L544,743 L537,741 L537,631 L536,630 L507,633 L506,634 L500,634 L499,635 L485,636 L484,637 L476,638 L476,735 L475,736 L466,736 L465,735 L465,644 L464,643 L464,639 L402,648 L402,729 L401,730 L364,727 L361,725 L361,661 L364,659 L370,659 L371,658 L377,658 L378,657 L394,655 L395,654 L395,650 L394,649 L362,653 L361,654 L355,654 L354,655 L340,656 L339,657 L327,658 L326,659 L318,659 L317,660 L313,660 L312,659 L312,655 L322,652 L342,650 L355,647 L393,643 L406,640 L413,640 L414,639 L420,639 L421,638 L434,637 L435,636 L441,636 L449,634 L456,634 L457,633 L463,633 L471,631 L479,631 L480,630 L492,629 L493,628 L509,627 L510,626 L530,624 L536,622 L552,621 L553,620 L576,618 L583,616 L607,614 L608,613 L615,613 L616,612 L624,612 L632,610 L640,610 L648,608 L671,606 L672,605 L701,602 L702,601 L709,601 L710,600 L716,600 L717,599 L723,599 L731,597 L739,597 L747,595 L755,595 L762,593 L770,593 L771,592 L792,590 L800,588 L832,585 L833,584 L861,581 L862,580 L879,579 L880,578 L887,578 L888,577 L898,577 L906,579 L915,579 L916,580 L923,580 L924,581 L956,584 L963,586 L979,587 L986,589 L1002,590 L1003,591 L1031,594 L1039,596 L1046,596 L1054,598 L1062,598 L1063,599 L1069,599 L1076,601 L1083,601 L1084,602 L1090,602 L1098,604 L1106,604 L1107,605 L1113,605 L1114,606 L1120,606 L1121,607 L1127,607 L1135,609 L1143,609 L1144,610 L1166,612 L1167,613 L1181,614 L1189,616 L1197,616 L1198,617 L1210,618 L1211,619 L1218,619 L1219,620 L1233,621 L1234,622 L1242,622 L1243,623 L1272,626 L1273,627 L1279,627 L1287,629 L1312,631 L1313,632 L1319,632 L1320,633 L1339,635 L1340,636 L1347,636 L1354,638 L1362,638 L1363,639 L1369,639 L1376,641 L1404,644 L1408,646ZM885,440 L886,441 L886,560 L883,562 L875,562 L869,564 L861,564 L853,566 L846,566 L845,567 L817,570 L816,569 L816,460 L819,458 L822,458 L826,456 L829,456 L833,454 L836,454 L840,452 L843,452 L847,450 L858,448 L875,442ZM1339,551 L1339,612 L1338,613 L1338,620 L1337,621 L1332,620 L1330,617 L1330,589 L1331,588 L1331,578 L1330,577 L1331,559 L1330,558 L1330,554 L1316,549 L1283,541 L1276,538 L1269,537 L1251,531 L1248,531 L1248,606 L1246,608 L1238,608 L1237,607 L1230,607 L1222,605 L1215,605 L1214,604 L1208,604 L1207,603 L1201,603 L1200,602 L1194,602 L1193,601 L1187,601 L1186,600 L1180,600 L1172,598 L1149,596 L1142,594 L1135,594 L1128,592 L1086,587 L1085,586 L1066,584 L1065,583 L1058,583 L1057,582 L1035,580 L1034,579 L1021,578 L1020,577 L1014,577 L1013,576 L1007,576 L999,574 L992,574 L991,573 L985,573 L977,571 L963,570 L959,568 L959,524 L958,523 L958,509 L959,508 L959,455 L958,454 L958,448 L955,448 L941,443 L920,438 L891,429 L885,429 L860,437 L843,441 L823,448 L820,448 L813,451 L799,454 L786,459 L779,460 L766,465 L749,469 L743,472 L743,579 L741,581 L709,585 L708,586 L702,586 L701,587 L695,587 L694,588 L688,588 L687,589 L666,591 L665,592 L657,592 L656,593 L650,593 L649,594 L643,594 L635,596 L620,597 L612,599 L604,599 L603,598 L603,583 L602,582 L602,578 L603,577 L603,546 L602,545 L603,543 L603,523 L602,522 L602,513 L600,513 L556,527 L553,527 L543,531 L526,535 L488,548 L485,548 L482,550 L482,564 L480,566 L444,575 L440,577 L429,579 L425,581 L421,581 L414,584 L411,584 L395,589 L395,625 L396,626 L404,624 L416,623 L417,622 L423,622 L424,621 L451,618 L458,616 L464,616 L470,614 L478,614 L479,613 L489,612 L490,611 L490,556 L493,554 L522,547 L543,540 L545,547 L545,599 L544,600 L545,607 L543,609 L525,611 L518,613 L504,614 L503,615 L497,615 L496,616 L477,618 L476,619 L464,620 L463,621 L456,621 L455,622 L429,625 L428,626 L422,626 L421,627 L389,631 L388,632 L376,633 L375,634 L369,634 L362,636 L358,635 L358,583 L360,581 L372,578 L391,571 L394,571 L429,559 L432,559 L435,557 L444,555 L466,547 L469,547 L491,539 L494,539 L506,534 L509,534 L542,523 L545,523 L551,520 L564,517 L577,512 L580,512 L587,509 L590,509 L597,506 L610,503 L616,500 L636,495 L665,485 L679,482 L689,478 L692,478 L728,466 L735,465 L778,451 L785,450 L798,445 L818,440 L828,436 L848,431 L861,426 L870,424 L873,422 L884,420 L887,418 L913,426 L916,426 L926,430 L933,431 L936,433 L957,438 L999,451 L1006,452 L1023,458 L1030,459 L1033,461 L1065,469 L1085,476 L1092,477 L1099,480 L1120,485 L1130,489 L1141,491 L1147,494 L1182,503 L1212,513 L1231,517 L1265,528 L1268,528 L1272,530 L1303,538 L1309,541 L1316,542 L1326,546 L1336,548ZM1248,241 L1248,281 L1249,282 L1295,282 L1296,281 L1296,241 L1295,240 L1249,240ZM1493,178 L1490,184 L1487,195 L1487,246 L1488,247 L1489,255 L1493,263 L1498,270 L1503,274 L1515,280 L1523,282 L1533,282 L1534,283 L1640,282 L1641,280 L1641,250 L1640,246 L1549,246 L1546,245 L1541,240 L1540,237 L1541,234 L1639,234 L1641,226 L1641,198 L1640,197 L1640,191 L1635,178 L1625,167 L1618,163 L1602,159 L1526,159 L1525,160 L1517,161 L1505,166ZM1540,201 L1548,193 L1581,193 L1584,194 L1589,199 L1590,206 L1589,207 L1582,207 L1581,208 L1545,208 L1540,206ZM998,159 L995,161 L995,281 L996,282 L1049,282 L1049,160 L1048,159ZM1059,159 L1059,162 L1114,221 L1105,232 L1062,276 L1059,280 L1059,282 L1126,282 L1150,257 L1160,266 L1174,282 L1241,282 L1241,280 L1190,226 L1187,221 L1243,163 L1244,161 L1243,159 L1178,159 L1151,187 L1125,159 L1119,159 L1118,158 L1117,159ZM865,177 L852,165 L842,161 L834,160 L833,159 L819,159 L818,158 L815,159 L749,159 L748,160 L740,161 L728,166 L715,179 L712,185 L709,196 L709,245 L713,258 L718,266 L725,273 L737,279 L749,282 L831,282 L832,281 L841,280 L853,275 L866,262 L870,254 L872,246 L873,203 L872,202 L871,190ZM765,202 L770,198 L775,196 L805,196 L806,197 L810,197 L816,202 L819,211 L819,231 L816,239 L813,242 L804,245 L777,245 L768,242 L763,236 L763,230 L762,229 L762,211ZM514,177 L508,170 L499,164 L482,159 L456,159 L455,158 L446,158 L445,159 L392,159 L375,164 L365,171 L359,178 L353,193 L353,199 L352,200 L352,240 L353,241 L354,252 L358,261 L372,275 L385,280 L395,281 L396,282 L476,282 L477,281 L483,281 L491,279 L505,272 L513,264 L517,257 L520,248 L520,242 L521,241 L521,197 L520,196 L519,188ZM408,204 L414,198 L420,196 L450,196 L457,198 L463,204 L465,209 L465,232 L463,237 L457,243 L449,245 L422,245 L414,243 L409,239 L406,231 L406,210ZM894,134 L894,158 L893,159 L877,159 L876,160 L876,196 L893,196 L894,197 L894,247 L895,248 L896,257 L901,268 L911,277 L924,282 L929,282 L930,283 L965,283 L966,282 L980,281 L982,279 L982,245 L981,244 L959,245 L954,243 L951,240 L949,234 L949,197 L950,196 L979,196 L979,160 L978,159 L950,159 L949,158 L949,122 L948,121 L924,127 L920,127 L912,130 L899,132ZM134,122 L134,281 L135,282 L191,282 L192,281 L192,230 L193,229 L223,229 L272,282 L345,282 L343,277 L338,273 L295,227 L312,223 L323,217 L333,206 L336,199 L338,191 L338,155 L336,147 L332,139 L324,130 L315,125 L306,122 L289,121 L288,120 L137,120ZM192,163 L193,162 L266,162 L271,164 L275,168 L277,173 L277,178 L275,183 L271,187 L266,189 L193,189 L192,188ZM1311,117 L1310,118 L1310,260 L1311,261 L1310,263 L1310,280 L1311,282 L1358,282 L1362,272 L1372,279 L1383,282 L1435,282 L1448,279 L1458,274 L1467,265 L1471,258 L1474,247 L1474,240 L1475,239 L1474,193 L1471,183 L1465,173 L1458,167 L1451,163 L1435,159 L1390,159 L1375,163 L1366,169 L1365,168 L1365,118 L1364,117ZM1366,200 L1373,196 L1407,196 L1413,198 L1418,203 L1420,209 L1420,232 L1419,233 L1419,237 L1415,242 L1407,245 L1373,245 L1368,243 L1365,239 L1365,202ZM995,118 L995,151 L1049,151 L1049,117 L996,117ZM533,118 L533,281 L534,282 L582,282 L583,276 L585,272 L591,277 L597,280 L605,281 L606,282 L658,282 L674,278 L684,272 L690,266 L697,251 L698,239 L699,238 L699,229 L698,228 L698,193 L697,192 L697,188 L692,177 L684,168 L673,162 L661,159 L613,159 L600,162 L589,169 L588,168 L588,118 L587,117 L534,117ZM593,197 L596,196 L630,196 L638,199 L643,206 L643,234 L641,239 L638,242 L629,245 L598,245 L591,243 L588,239 L588,203Z\"/>\n<path fill=\"#5B95C8\" fill-rule=\"evenodd\" d=\"M1143,328 L1137,334 L1136,337 L1137,342 L1140,346 L1144,348 L1150,348 L1156,343 L1157,340 L1156,333 L1150,328ZM594,328 L588,334 L588,341 L593,347 L601,348 L607,344 L609,338 L608,334 L602,328ZM1591,313 L1590,314 L1609,341 L1609,360 L1617,360 L1618,359 L1618,341 L1635,317 L1636,313 L1635,312 L1628,312 L1614,331 L1612,330 L1605,319 L1599,312 L1598,313ZM1539,312 L1537,314 L1538,321 L1551,321 L1552,322 L1552,358 L1553,360 L1561,360 L1562,359 L1562,322 L1563,321 L1576,321 L1577,320 L1577,313 L1576,312ZM1519,312 L1512,313 L1512,360 L1520,360 L1521,358 L1521,314ZM1453,312 L1452,313 L1452,360 L1460,360 L1461,359 L1461,343 L1462,342 L1469,342 L1483,360 L1492,360 L1493,359 L1481,343 L1482,341 L1487,339 L1490,336 L1492,331 L1492,324 L1489,318 L1484,314 L1477,312ZM1461,322 L1462,321 L1478,321 L1482,324 L1483,329 L1478,334 L1462,334 L1461,333ZM1391,313 L1391,347 L1394,354 L1398,358 L1405,361 L1418,361 L1424,359 L1428,356 L1432,348 L1432,313 L1431,312 L1425,312 L1423,314 L1423,346 L1419,351 L1414,353 L1408,353 L1402,349 L1400,344 L1400,313 L1399,312ZM1273,313 L1273,359 L1274,360 L1308,360 L1308,352 L1283,352 L1282,351 L1282,341 L1283,340 L1305,340 L1306,339 L1306,332 L1283,332 L1282,331 L1282,322 L1283,321 L1306,321 L1308,319 L1308,314 L1306,312 L1275,312ZM1040,313 L1040,359 L1041,360 L1048,360 L1049,359 L1049,345 L1054,341 L1071,360 L1082,360 L1081,357 L1061,335 L1081,313 L1079,312 L1071,312 L1051,331 L1049,330 L1049,313 L1048,312ZM982,312 L981,313 L981,325 L980,326 L980,345 L981,346 L981,356 L980,358 L981,360 L989,360 L990,343 L991,342 L992,343 L993,342 L998,343 L1012,360 L1021,360 L1020,356 L1010,343 L1011,341 L1017,338 L1020,333 L1021,326 L1019,320 L1013,314 L1006,312ZM989,325 L991,321 L1007,321 L1011,324 L1012,328 L1006,334 L991,334 L990,333ZM832,313 L834,322 L838,332 L838,335 L847,360 L854,360 L856,358 L865,330 L867,332 L876,359 L877,360 L884,360 L885,359 L899,315 L898,312 L891,312 L890,313 L885,327 L883,337 L880,343 L870,313 L863,312 L861,314 L854,337 L851,342 L848,336 L841,313 L839,312ZM781,312 L780,313 L780,320 L781,321 L794,321 L795,322 L795,358 L796,360 L804,360 L804,329 L805,328 L805,322 L806,321 L818,321 L820,319 L820,314 L818,312ZM731,312 L729,314 L729,355 L730,356 L730,360 L765,360 L765,353 L764,352 L740,352 L739,351 L739,341 L740,340 L762,340 L763,339 L763,333 L762,332 L740,332 L739,331 L739,322 L740,321 L763,321 L765,319 L764,313 L763,312ZM664,313 L664,359 L665,360 L672,360 L673,359 L673,330 L674,329 L698,360 L707,360 L707,313 L706,312 L698,313 L698,342 L697,343 L673,312 L666,312ZM493,312 L492,314 L508,336 L491,359 L492,360 L501,360 L510,348 L515,344 L527,360 L536,360 L537,358 L521,337 L521,334 L536,315 L536,313 L535,312 L527,312 L514,328 L501,312ZM466,312 L465,313 L465,359 L466,360 L474,360 L474,312ZM410,312 L409,313 L409,319 L413,321 L423,321 L424,322 L424,359 L425,360 L432,360 L433,359 L433,322 L435,320 L436,321 L448,320 L449,319 L449,314 L448,312ZM274,313 L274,323 L273,324 L273,358 L275,360 L282,360 L283,359 L283,336 L284,335 L288,341 L296,358 L302,358 L307,350 L311,340 L313,338 L313,336 L315,334 L316,335 L316,359 L317,360 L324,360 L325,359 L325,313 L324,312 L315,312 L303,338 L299,343 L283,312 L275,312ZM139,312 L138,313 L138,359 L139,360 L161,360 L162,359 L166,359 L172,356 L179,349 L182,343 L182,330 L179,322 L172,315 L164,312ZM148,320 L163,321 L170,326 L173,333 L173,338 L171,344 L165,350 L162,351 L148,351 L147,350 L147,321ZM1344,312 L1339,314 L1330,322 L1326,332 L1327,345 L1330,351 L1338,358 L1346,361 L1357,361 L1368,356 L1371,353 L1371,351 L1366,346 L1361,350 L1354,353 L1349,353 L1343,351 L1338,346 L1336,342 L1336,331 L1338,327 L1343,322 L1348,320 L1358,321 L1365,326 L1368,325 L1371,320 L1366,315 L1359,312 L1354,312 L1353,311ZM1237,311 L1224,313 L1220,315 L1215,322 L1215,330 L1221,337 L1230,340 L1239,341 L1244,345 L1244,348 L1240,352 L1237,353 L1230,353 L1223,350 L1220,347 L1218,347 L1214,352 L1214,354 L1227,361 L1243,360 L1247,358 L1251,354 L1253,350 L1253,341 L1247,335 L1243,333 L1227,330 L1224,327 L1224,324 L1229,320 L1237,320 L1244,323 L1246,325 L1249,323 L1251,318 L1249,316ZM929,312 L922,315 L913,325 L911,331 L911,342 L915,351 L920,356 L927,360 L931,361 L946,360 L952,357 L959,350 L962,344 L962,329 L961,326 L954,317 L947,313 L939,311ZM930,321 L933,320 L944,321 L950,326 L953,333 L952,343 L943,352 L939,353 L930,352 L923,346 L920,339 L921,330 L924,325ZM355,315 L350,320 L345,330 L346,345 L352,354 L360,359 L367,361 L379,360 L387,356 L393,350 L397,340 L397,332 L394,323 L385,314 L377,311 L364,311ZM361,322 L365,320 L376,320 L381,322 L385,326 L387,330 L387,341 L385,345 L380,350 L375,352 L366,352 L358,347 L355,342 L354,333 L357,326ZM215,313 L205,322 L202,329 L201,338 L204,348 L211,356 L219,360 L230,361 L242,357 L249,351 L253,342 L253,336 L254,335 L253,334 L253,328 L250,322 L243,315 L234,311 L221,311ZM218,322 L222,320 L233,320 L237,322 L242,327 L244,332 L244,339 L241,346 L237,350 L232,352 L223,352 L217,349 L213,345 L211,340 L211,332 L213,327Z\"/>\n</svg>\n";

function rhiUxEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}

function rhiUxDisplay(value, fallback = "—") {
  return value === undefined || value === null || value === "" ? fallback : String(value);
}

function rhiUxLocaleCandidates(locale = "en") {
  const normalized = String(locale || "en").trim().replace(/_/g, "-").toLowerCase();
  const base = normalized.split("-")[0] || "en";
  return [...new Set([normalized, base, "en"])];
}

function rhiUxTranslate(resources = {}, key = "", { locale = "en", params = {}, fallback = "" } = {}) {
  const wanted = String(key || "");
  let template = "";
  for (const candidate of rhiUxLocaleCandidates(locale)) {
    const row = resources?.[candidate];
    if (row && Object.prototype.hasOwnProperty.call(row, wanted)) {
      template = String(row[wanted] ?? "");
      break;
    }
  }
  if (!template) template = fallback || wanted;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) => rhiUxEscape(rhiUxDisplay(params?.[name], "")));
}

function rhiUxFormatNumber(value, { locale = "en", maximumFractionDigits = 2, minimumFractionDigits = 0 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { maximumFractionDigits, minimumFractionDigits }).format(Number(value));
}

function rhiUxFormatCurrency(value, currency = "EUR", { locale = "en", maximumFractionDigits = 2 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { style:"currency", currency, maximumFractionDigits }).format(Number(value));
}

function rhiUxFormatPercent(value, { locale = "en", scale = 100, maximumFractionDigits = 1 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { style:"percent", maximumFractionDigits }).format(Number(value) / Number(scale || 100));
}

function rhiUxFormatDateTime(value, { locale = "en", dateStyle = "medium", timeStyle = "short" } = {}) {
  if (value === undefined || value === null || value === "") return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(locale, { dateStyle, timeStyle }).format(date);
}

function rhiUxStatusItem({ icon = "•", label = "", value = "—", detail = "" } = {}) {
  const iconMarkup = /^mdi:/.test(String(icon || "")) ? `<ha-icon icon="${rhiUxEscape(icon)}"></ha-icon>` : rhiUxEscape(icon);
  return `<div class="rhiUxStatusItem"><span class="rhiUxStatusIcon">${iconMarkup}</span><div class="rhiUxStatusCopy"><small>${rhiUxEscape(label)}</small><b>${rhiUxEscape(rhiUxDisplay(value))}</b>${detail ? `<em>${rhiUxEscape(detail)}</em>` : ""}</div></div>`;
}

function rhiUxStatusGrid(items = []) {
  return `<section class="rhiUxStatusGrid">${items.map(rhiUxStatusItem).join("")}</section>`;
}

function rhiUxPageHero({ eyebrow = "", title = "", description = "", image = "", imageAlt = "" } = {}) {
  return `<section class="rhiUxPageHero"><div class="rhiUxPageHeroCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<h2>${rhiUxEscape(title)}</h2>${description ? `<p>${rhiUxEscape(description)}</p>` : ""}</div>${image ? `<div class="rhiUxPageHeroArt"><img src="${rhiUxEscape(image)}" alt="${rhiUxEscape(imageAlt)}"></div>` : ""}</section>`;
}

function rhiUxState({ state = "unavailable", title = "Unavailable", detail = "" } = {}) {
  return `<div class="rhiUxState" data-state="${rhiUxEscape(state)}"><b>${rhiUxEscape(title)}</b>${detail ? `<span>${rhiUxEscape(detail)}</span>` : ""}</div>`;
}

function rhiUxConclusion({ title = "", detail = "", label = "Conclusion" } = {}) {
  return `<section class="rhiUxConclusion"><div><small>${rhiUxEscape(label)}</small><h2>${rhiUxEscape(title)}</h2>${detail ? `<p>${rhiUxEscape(detail)}</p>` : ""}</div></section>`;
}

function rhiUxTechnicalFooter({ product = "", uxVersion = "", backendVersion = "", issue = "", severity = "" } = {}) {
  return `<footer class="rhiUxTechnicalFooter"><span>${rhiUxEscape(product)} UX ${rhiUxEscape(uxVersion)}</span><span>Backend ${rhiUxEscape(rhiUxDisplay(backendVersion,"Unknown"))}</span>${issue ? `<span data-severity="${rhiUxEscape(severity)}">${rhiUxEscape(issue)}</span>` : ""}</footer>`;
}

function rhiUxCompanyBrand({ ariaLabel = "Robotix.be — DomotiX · Network · Security" } = {}) {
  return `<span class="rhiUxCompanyLogo" role="img" aria-label="${rhiUxEscape(ariaLabel)}">${RHI_UX_COMPANY_LOGO_SVG}</span>`;
}

function rhiUxDomainShell({ product = "Home Intelligence", domain = "", modules = [], activeModule = "", activeItem = "", brandHtml = rhiUxCompanyBrand() } = {}) {
  const selected = modules.find(row => String(row.id || "") === String(activeModule || "")) || modules[0] || { items:[] };
  const moduleButtons = modules.map(row => {
    const active = String(row.id || "") === String(selected.id || "");
    return `<button type="button" class="rhiUxModuleTab${active ? " active" : ""}" data-rhi-module="${rhiUxEscape(row.id || "")}"${row.target ? ` data-nav="${rhiUxEscape(row.target)}"` : ""}><span>${rhiUxEscape(row.label || row.id || "")}</span></button>`;
  }).join("");
  const itemButtons = (selected.items || []).map(row => {
    const active = String(row.id || "") === String(activeItem || "");
    return `<button type="button" class="rhiUxDomainTab${active ? " active" : ""}" data-rhi-item="${rhiUxEscape(row.id || "")}"${row.target ? ` data-nav="${rhiUxEscape(row.target)}"` : ""}><span>${rhiUxEscape(row.label || row.id || "")}</span></button>`;
  }).join("");
  return `<header class="rhiUxDomainShell"><div class="rhiUxProductArea"><div class="rhiUxDomainShellTop"><div class="rhiUxDomainIdentity"><span>${rhiUxEscape(product)}</span><strong>${rhiUxEscape(domain)}</strong></div><nav class="rhiUxModuleTabs" aria-label="Modules">${moduleButtons}</nav></div><div class="rhiUxDomainShellBottom"><nav class="rhiUxDomainTabs" aria-label="${rhiUxEscape(selected.label || domain || "Domain")} navigation">${itemButtons}</nav></div></div>${brandHtml ? `<div class="rhiUxCompanyBrand">${brandHtml}</div>` : ""}</header>`;
}


function rhiUxQuickActionBar({ label = "Quick actions", actions = [] } = {}) {
  const visibleActions = actions.filter(action => action?.visible !== false);
  if (!visibleActions.length) return "";
  return `<section class="rhiUxQuickActionBar" aria-label="${rhiUxEscape(label)}"><small>${rhiUxEscape(label)}</small><div class="rhiUxQuickActions">${visibleActions.map((action,index) => {
    const disabled = action.enabled === false || action.disabled === true;
    const reason = String(action.reason || "");
    return `<button type="button" class="rhiUxQuickAction${action.primary || index === 0 ? " primary" : ""}"${action.target ? ` data-nav="${rhiUxEscape(action.target)}"` : ""}${disabled ? " disabled" : ""}${reason ? ` title="${rhiUxEscape(reason)}"` : ""}>${action.icon ? `<ha-icon icon="${rhiUxEscape(action.icon)}"></ha-icon>` : ""}<span>${rhiUxEscape(action.label || "Open")}</span></button>`;
  }).join("")}</div></section>`;
}

function rhiUxContextBar({ label = "View", controls = [], controlsId = "" } = {}) {
  if (!Array.isArray(controls) || controls.length === 0) return "";
  const labelled = label ? `<small>${rhiUxEscape(label)}</small>` : "";
  const body = controls.filter(control => control?.visible !== false).map((control,index) => {
    const attrs = [];
    if (control.value !== undefined) attrs.push(`data-value="${rhiUxEscape(control.value)}"`);
    if (control.target) attrs.push(`data-nav="${rhiUxEscape(control.target)}"`);
    if (control.pressed !== undefined) attrs.push(`aria-pressed="${control.pressed ? "true" : "false"}"`);
    if (control.enabled === false || control.disabled) attrs.push("disabled");
    if (control.reason) attrs.push(`title="${rhiUxEscape(control.reason)}"`);
    const cls = `rhiUxContextControl${control.active || control.pressed ? " active" : ""}`;
    return `<button type="button" class="${cls}" ${attrs.join(" ")}>${rhiUxEscape(control.label || control.value || `Option ${index+1}`)}</button>`;
  }).join("");
  const idAttr = controlsId ? ` aria-controls="${rhiUxEscape(controlsId)}"` : "";
  return `<section class="rhiUxContextBar" aria-label="${rhiUxEscape(label || "View controls")}"${idAttr}>${labelled}<div class="rhiUxContextControls">${body}</div></section>`;
}


function rhiUxPageTemplate({ hero = "", status = "", actions = "", context = "", content = "", className = "" } = {}) {
  return `<main class="rhiUxPage rhiUxPageStack ${rhiUxEscape(className)}">${hero}${status}${actions}${context}<section class="rhiUxPageContent">${content}</section></main>`;
}


/* Shared presentation only. Domain adapters supply the factual values and safe actions. */
function rhiUxCompactAssetRow({
  name = "", visualHtml = "", context = "", power = "—", state = "",
  relationshipLabel = "", relationshipTarget = "", disclosureHtml = ""
} = {}) {
  const link = relationshipLabel && relationshipTarget
    ? `<button type="button" class="rhiUxAssetRelationshipLink" data-nav="${rhiUxEscape(relationshipTarget)}">${rhiUxEscape(relationshipLabel)}</button>`
    : (relationshipLabel ? `<span>${rhiUxEscape(relationshipLabel)}</span>` : "");
  return `<div class="rhiUxAssetRow">
    <div class="rhiUxAssetImage">${visualHtml}</div>
    <div class="rhiUxAssetRowIdentity"><strong class="rhiUxAssetName">${rhiUxEscape(name)}</strong>${context ? `<span class="rhiUxAssetContext">${rhiUxEscape(context)}</span>` : ""}${link ? `<div class="rhiUxAssetRowRelationship">${link}</div>` : ""}</div>
    <div class="rhiUxAssetLive"><strong class="rhiUxAssetPower">${rhiUxEscape(rhiUxDisplay(power))}</strong>${state ? `<span class="rhiUxAssetState">${rhiUxEscape(state)}</span>` : ""}</div>
    ${disclosureHtml ? `<div class="rhiUxAssetExpand">${disclosureHtml}</div>` : ""}
  </div>`;
}

function rhiUxAssetCardShell({ identity = "", facts = "", relationships = "", actions = "", details = "", feedback = "", className = "" } = {}) {
  const cls = ["rhiUxAssetCardShell", String(className || "").trim()].filter(Boolean).join(" ");
  const body = [
    identity ? `<div class="rhiUxAssetCardIdentity">${identity}</div>` : "",
    facts ? `<div class="rhiUxAssetCardFacts">${facts}</div>` : "",
    relationships ? `<div class="rhiUxAssetCardRelationships">${relationships}</div>` : "",
    actions ? `<div class="rhiUxAssetCardActions">${actions}</div>` : "",
    details ? `<div class="rhiUxAssetCardDetails">${details}</div>` : "",
    feedback ? `<div class="rhiUxAssetCardFeedback">${feedback}</div>` : ""
  ].join("");
  return `<article class="${rhiUxEscape(cls)}">${body}</article>`;
}

function rhiUxAssetIdentity({ eyebrow = "", title = "", subtitle = "", visual = "" } = {}) {
  return `<header class="rhiUxAssetIdentity">${visual ? `<div class="rhiUxAssetVisual">${visual}</div>` : ""}<div class="rhiUxAssetIdentityCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<h2>${rhiUxEscape(title)}</h2>${subtitle ? `<p>${rhiUxEscape(subtitle)}</p>` : ""}</div></header>`;
}

function rhiUxAssetFactGrid(items = []) {
  return `<div class="rhiUxAssetFactGrid">${items.map(item => `<div class="rhiUxAssetFact"><small>${rhiUxEscape(item?.label || "")}</small><b>${rhiUxEscape(rhiUxDisplay(item?.value))}</b>${item?.detail ? `<span>${rhiUxEscape(item.detail)}</span>` : ""}</div>`).join("")}</div>`;
}

function rhiUxAssetRelationship({ label = "", value = "", detail = "", target = "" } = {}) {
  return `<div class="rhiUxAssetRelationship"><div><small>${rhiUxEscape(label)}</small><b>${rhiUxEscape(rhiUxDisplay(value))}</b>${detail ? `<span>${rhiUxEscape(detail)}</span>` : ""}</div>${target ? `<button type="button" data-nav="${rhiUxEscape(target)}">Open</button>` : ""}</div>`;
}

function rhiUxAssetDisclosure({ title = "Details", content = "", open = false } = {}) {
  return `<details class="rhiUxAssetDisclosure"${open ? " open" : ""}><summary>${rhiUxEscape(title)}</summary><div>${content}</div></details>`;
}

function rhiUxWriteFeedback({ state = "idle", message = "" } = {}) {
  if (!message) return "";
  return `<div class="rhiUxWriteFeedback" data-state="${rhiUxEscape(state)}" role="status">${rhiUxEscape(message)}</div>`;
}




const RHI_UX_NAVIGATION_STORAGE_KEY = "rhi.navigation.registry.v1";

function rhiUxReadNavigationRegistry(storage = globalThis?.localStorage) {
  try {
    const raw = storage?.getItem?.(RHI_UX_NAVIGATION_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (_) {
    return {};
  }
}

function rhiUxRegisterDomainNavigation({ domain = "", assetDetailTemplate = "" } = {}, storage = globalThis?.localStorage) {
  const key = String(domain || "").trim();
  const template = String(assetDetailTemplate || "").trim();
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(key)) return false;
  if (!template || !template.includes("{asset_id}")) return false;
  if (/^https?:\/\//i.test(template)) return false;
  try {
    const registry = rhiUxReadNavigationRegistry(storage);
    registry[key] = { asset_detail_template:template };
    storage?.setItem?.(RHI_UX_NAVIGATION_STORAGE_KEY, JSON.stringify(registry));
    return true;
  } catch (_) {
    return false;
  }
}

function rhiUxResolveDomainAssetNavigation(domain = "", assetId = "", storage = globalThis?.localStorage) {
  const key = String(domain || "").trim();
  const id = String(assetId || "").trim();
  if (!key || !id) return "";
  const row = rhiUxReadNavigationRegistry(storage)[key];
  const template = String(row?.asset_detail_template || "");
  if (!template.includes("{asset_id}")) return "";
  return template.replaceAll("{asset_id}", encodeURIComponent(id));
}


function rhiUxVisualPickerStyles() {
  return `
.rhiUxVisualPickerBackdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.44);display:grid;place-items:center;padding:20px}
.rhiUxVisualPickerPanel{width:min(920px,94vw);max-height:min(82vh,760px);overflow:hidden;background:#fff;border:1px solid var(--rhi-color-line,#e5ebf3);border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.24);padding:16px;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:10px}
.rhiUxVisualPickerHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-height:0}
.rhiUxVisualPickerHead small{font-size:var(--rhi-font-label);font-weight:800;letter-spacing:.12em;color:#64748b}.rhiUxVisualPickerHead h3{margin:2px 0 0;font-size:20px}.rhiUxVisualPickerHead p{margin:3px 0 0;font-size:11px;color:#64748b}
.rhiUxVisualPickerFilters{display:flex;gap:6px;flex-wrap:wrap;margin:0;min-height:0}
.rhiUxVisualPickerFilters button{border:1px solid #dbe3ee;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer}.rhiUxVisualPickerFilters button.selected{border-color:#93c5fd;background:#eff6ff;color:#1d4ed8}
.rhiUxVisualChoiceGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:142px;gap:8px;margin:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px 1px;align-content:start}
.rhiUxVisualChoice{height:142px;min-height:142px;max-height:142px;display:grid;grid-template-rows:86px minmax(0,1fr);gap:6px;align-items:stretch;text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px;cursor:pointer;overflow:hidden}.rhiUxVisualChoice:hover{border-color:#93c5fd;background:#f8fbff}.rhiUxVisualChoice.selected{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12);background:#f8fbff}
.rhiUxVisualChoiceImage{width:100%;height:86px;min-width:0;min-height:86px;max-width:none;max-height:86px;display:grid;place-items:center;overflow:hidden}.rhiUxVisualChoiceImage img{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center}
.rhiUxVisualChoiceCopy{min-width:0;align-self:end}.rhiUxVisualChoiceCopy small,.rhiUxVisualChoiceCopy b,.rhiUxVisualChoiceCopy em{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rhiUxVisualChoiceCopy small{font-size:var(--rhi-font-label);color:#64748b;text-transform:uppercase}.rhiUxVisualChoiceCopy b{font-size:12px;margin-top:1px}.rhiUxVisualChoiceCopy em{font-size:var(--rhi-font-small);color:#64748b;font-style:normal;margin-top:1px}
.rhiUxVisualPickerRefine{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:8px;margin:0}.rhiUxVisualPickerRefine label span{display:block;font-size:var(--rhi-font-label);color:#64748b;margin-bottom:3px}.rhiUxVisualPickerRefine select{width:100%;height:34px;border:1px solid #dbe3ee;border-radius:8px;background:#fff;padding:0 8px}
.rhiUxVisualPickerFooter{display:flex;align-items:center;gap:8px;margin:0;padding-top:9px;border-top:1px solid #edf1f6}.rhiUxVisualPickerSpacer{flex:1}.rhiUxVisualPickerFooter button{height:34px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;padding:0 12px;font-size:var(--rhi-font-small);font-weight:700}.rhiUxVisualPickerFooter button.primary{background:#0b65ea;color:#fff;border-color:#0b65ea}.rhiUxVisualPickerFooter button:disabled{opacity:.45}
@media(max-width:900px){.rhiUxVisualChoiceGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.rhiUxVisualPickerBackdrop{padding:8px}.rhiUxVisualPickerPanel{width:96vw;max-height:88vh;padding:12px}.rhiUxVisualChoiceGrid{grid-template-columns:1fr;grid-auto-rows:116px}.rhiUxVisualChoice{height:116px;min-height:116px;max-height:116px;grid-template-columns:94px minmax(0,1fr);grid-template-rows:1fr}.rhiUxVisualChoiceImage{width:94px;height:86px;min-width:94px;max-width:94px}.rhiUxVisualChoiceCopy{align-self:center}.rhiUxVisualPickerRefine{grid-template-columns:1fr 1fr}.rhiUxVisualPickerFooter{flex-wrap:wrap}}
`;
}

function rhiUxVisualPickerShell({
  eyebrow = "Appearance",
  title = "Choose appearance",
  description = "",
  filtersHtml = "",
  choicesHtml = "",
  refineHtml = "",
  selectedHtml = "",
  resetHtml = "",
  cancelHtml = "",
  saveHtml = "",
  modal = false,
  closeHtml = ""
} = {}) {
  const panel = `<section class="rhiUxVisualPickerPanel" role="${modal ? "dialog" : "region"}"${modal ? ' aria-modal="true"' : ""}>
    <header class="rhiUxVisualPickerHead"><div><small>${rhiUxEscape(eyebrow)}</small><h3>${rhiUxEscape(title)}</h3>${description ? `<p>${rhiUxEscape(description)}</p>` : ""}</div>${closeHtml}</header>
    ${filtersHtml ? `<div class="rhiUxVisualPickerFilters">${filtersHtml}</div>` : ""}
    <div class="rhiUxVisualChoiceGrid">${choicesHtml}</div>
    ${refineHtml ? `<div class="rhiUxVisualPickerRefine">${refineHtml}</div>` : ""}
    <footer class="rhiUxVisualPickerFooter">${resetHtml}<span class="rhiUxVisualPickerSpacer"></span>${selectedHtml}${cancelHtml}${saveHtml}</footer>
  </section>`;
  return modal ? `<div class="rhiUxVisualPickerBackdrop">${panel}</div>` : panel;
}


function rhiUxVisualFilterButtons({ values = [], active = "all", allLabel = "All", attribute = "data-rhi-visual-filter" } = {}) {
  const rows = [{ value:"all", label:allLabel }, ...values.map(value => typeof value === "object" ? value : { value, label:value })];
  return rows.map(row => { const value=String(row?.value ?? ""); const label=String(row?.label ?? value); const selected=value===String(active ?? "all"); return `<button type="button" class="${selected ? "selected" : ""}" ${rhiUxEscape(attribute)}="${rhiUxEscape(value)}" aria-pressed="${selected ? "true" : "false"}">${rhiUxEscape(label)}</button>`; }).join("");
}
function rhiUxVisualChoice({ id = "", image = "", imageAlt = "", eyebrow = "", label = "", detail = "", selected = false, imageStyle = "", attributes = {} } = {}) {
  const attrs=Object.entries(attributes || {}).filter(([key])=>/^data-[a-z0-9_-]+$/i.test(String(key))).map(([key,value])=>`${rhiUxEscape(key)}="${rhiUxEscape(value)}"`).join(" "); const style=imageStyle ? ` style="${rhiUxEscape(imageStyle)}"` : "";
  return `<button type="button" class="rhiUxVisualChoice${selected ? " selected" : ""}" data-rhi-visual-choice="${rhiUxEscape(id)}" ${attrs} aria-pressed="${selected ? "true" : "false"}><span class="rhiUxVisualChoiceImage">${image ? `<img src="${rhiUxEscape(image)}" alt="${rhiUxEscape(imageAlt)}"${style}>` : ""}</span><span class="rhiUxVisualChoiceCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<b>${rhiUxEscape(label)}</b>${detail ? `<em>${rhiUxEscape(detail)}</em>` : ""}</span></button>`;
}
function rhiUxVisualSelect({ label = "", value = "", options = [], placeholder = "", disabled = false, attribute = "data-rhi-visual-select" } = {}) {
  const current=String(value ?? ""); const first=placeholder ? `<option value="" ${current ? "" : "selected"} disabled>${rhiUxEscape(placeholder)}</option>` : ""; const rows=options.map(row=>typeof row==="object" ? row : {value:row,label:row}).map(row=>`<option value="${rhiUxEscape(row.value)}" ${String(row.value)===current ? "selected" : ""}>${rhiUxEscape(row.label ?? row.value)}</option>`).join(""); return `<label><span>${rhiUxEscape(label)}</span><select ${rhiUxEscape(attribute)}="1" ${disabled ? "disabled" : ""}>${first}${rows}</select></label>`;
}


// Existing native room status entities own the resident-facing properties.
const RHI_MM_VIEWS = Object.freeze(['overview','settings','discovery','insights','rooms','activities','devices','diagnostics']);
const RHI_MM_PHASES = ['idle','starting','active','partial','stopping','interrupted','error'];

function rhiMmRoomCandidates(hass) {
  return Object.entries(hass?.states||{}).filter(([id,state])=>id.startsWith('sensor.')&&
    typeof state?.attributes?.rhi_multimedia_room==='string');
}
function rhiMmRooms(hass,candidates=rhiMmRoomCandidates(hass)) {
  const counts=new Map();
  for(const [,state] of candidates){const key=state.attributes.rhi_multimedia_room;counts.set(key,(counts.get(key)||0)+1);}
  const rooms=[];const versions=new Set();let unavailable=0;
  for(const [entityId,state] of candidates){
    const a=state.attributes;
    if(!a.rhi_multimedia_room||counts.get(a.rhi_multimedia_room)!==1||
      !RHI_MM_PHASES.includes(state.state)||typeof a.room_name!=='string'||
      typeof a.backend_version!=='string'||!Array.isArray(a.source_roles)||!Array.isArray(a.activities)||
      !a.commands||typeof a.commands!=='object'||
      !['active','playing','attention','foundation_approved'].every(k=>typeof a[k]==='boolean')||
      !['playing','on','idle','off','unknown'].includes(a.native_status)){
      unavailable++;continue;
    }
    // Only presentation names are mapped. No inferred native routing, activity
    // availability or playback from raw vendor entities.
    const {rhi_multimedia_room:roomId,room_name:roomName,source_roles:roles,...props}=a;
    rooms.push({...props,id:roomId,name:roomName,phase:state.state,devices:roles,entityId});
    versions.add(a.backend_version);
  }
  if(!rooms.length||versions.size!==1)return {ready:false,reason:'No available native Multimedia room status. Complete Foundation selection and room configuration, or check diagnostics.'};
  return {ready:true,backendVersion:[...versions][0],rooms,unavailable};
}

function rhiMmCanRun(room, type, activityId = '') {
  if (!room) return false;
  if (type === 'stop_activity') return room.commands?.stop?.enabled === true;
  if (['starting','stopping'].includes(room.phase)) return false;
  if (type === 'start_activity') return !!room.activities.find(a => a.id === activityId && a.available);
  if (type === 'recover_activity') return room.commands?.recover?.enabled === true;
  return false;
}

function rhiMmIntent(room, service, activity = '') {
  if (!rhiMmCanRun(room, service, activity)) return null;
  const data = {room:room.id};
  if (service === 'start_activity') data.activity = activity;
  else if (service === 'stop_activity' || service === 'recover_activity') data.expected_activity = room.activity_id || '';
  return {domain:'rhi_multimedia',service,data};
}

function rhiMmShortcutIntent(room, action, key){
  // Native backend publishes the only active activity's mapped controls.
  // No guessed player, device or macro owner in the browser.
  if(!room||room.phase!=='active'||room.control_owner==='harmony'||
     typeof key!=='string'||!key)return null;
  const active=room.activities?.find(a=>a.id===room.activity_id&&a.active===true);
  if(!active)return null;
  if(action==='press_activity_button'){
    if(!Array.isArray(active.button_map)||
       !active.button_map.some(button=>button.button===key&&button.enabled===true))return null;
    return {domain:'rhi_multimedia',service:action,data:{room:room.id,button:key,expected_activity:room.activity_id}};
  }
  if(action==='run_activity_macro'){
    if(!Array.isArray(active.macros)||
       !active.macros.some(macro=>macro.id===key&&macro.enabled===true))return null;
    return {domain:'rhi_multimedia',service:action,data:{room:room.id,macro:key,expected_activity:room.activity_id}};
  }
  return null;
}

function rhiMmDeviceIntent(room, key, action, value, expectedActivity) {
  const device=room?.devices?.find(d=>d.key===key);
  const capability=device?.controls?.[action];
  if(!device?.foundation_approved||!capability?.enabled||['starting','stopping'].includes(room.phase))return null;
  const computerKey=action==='remote_key'&&device.concept==='network';
  const activityBound=['seek','remote_key','remote_text','remote_hold','remote_repeat','computer_launch'].includes(action);
  if(activityBound&&expectedActivity!==undefined&&(expectedActivity||null)!==(room.activity_id||null))return null;
  if(Array.isArray(capability.options)){if(typeof value!=='string'||!capability.options.includes(value))return null;}
  else if(action==='volume'){if(typeof value!=='number'||!Number.isFinite(value)||value<0||value>1)return null;}
  else if(action==='seek'){
    if(typeof value!=='number'||!Number.isFinite(value)||!Number.isFinite(capability.max_seconds)||value<0||value>capability.max_seconds)return null;
    if(room.now_playing?.device_key!==key||!Number.isFinite(room.now_playing?.duration)||value>room.now_playing.duration)return null;
  }
  else if(action==='mute'){if(typeof value!=='boolean')return null;}
  else if(action==='remote_text'){
    if(typeof value!=='string'||value.length<1||value.length>256||/[\x00-\x1f\x7f]/.test(value))return null;
  }else if(value!==undefined&&value!==null)return null;
  return {domain:'rhi_multimedia',service:'control_device',data:{room:room.id,device:key,action,...(value!==undefined&&value!==null?{value}:{}),...(action==='computer_launch'||computerKey?{expected_activity:room.activity_id||''}:activityBound&&room.phase==='active'&&room.activity_id?{expected_activity:room.activity_id}:{})}};
}


// Native HA response belongs to this invocation; no older transport fallback.
async function rhiMmExecute(hass,intent){
  const reply=await hass.callWS({type:'call_service',domain:intent.domain,service:intent.service,
    service_data:intent.data,return_response:true});
  const result=reply?.response;
  if(!result||result.room!==intent.data.room||result.service!==intent.service||
    (intent.service==='start_activity'&&result.activity!==intent.data.activity)||
    (intent.service==='control_device'&&(result.device!==intent.data.device||result.action!==intent.data.action))||
    (intent.service==='press_activity_button'&&result.button!==intent.data.button)||
    (intent.service==='run_activity_macro'&&result.macro!==intent.data.macro)||
    !['confirmed','submitted','failed','cancelled'].includes(result.result)){
    return {result:'unknown'};
  }
  return result;
}


// Independently installed Core cards own their own reads, writes and history.
// Scope is an explicit set of existing Multimedia room IDs, never widened.
function rhiMmContextSpecs(hass,roomIds){
  if(!Array.isArray(roomIds)||!roomIds.length||roomIds.some(id=>typeof id!=='string'||!id.trim())||new Set(roomIds).size!==roomIds.length)return [];
  const scope={owner:'multimedia',asset_ids:[...roomIds].sort(),embedded:true};
  const services=hass?.services||{};
  const rows=[];
  if(services.rhi_notifications?.get_events)rows.push({id:'events',tag:'rhi-notifications-card',config:{...scope,view:'events',read_only:true}});
  // Finance is deliberately not applicable: no qualified Multimedia meter.
  if(services.rhi_notifications?.get_incidents)rows.push({id:'notifications',tag:'rhi-notifications-card',config:{...scope}});
  if(services.rhi_planning?.get_overview){
    // Core Planning is the sole authoring authority. Do not disable its
    // qualified owner/asset editor merely because it is embedded by Premium.
    // A partial Core installation or resident account remains read-only.
    const canManage=hass?.user?.is_admin===true &&
      !!services.rhi_planning.get_authoring && !!services.rhi_planning.set_target_approval;
    rows.push({id:'planning',tag:'rhi-planning-overview-card',config:{...scope,read_only:!canManage}});
  }
  return rows;
}
async function rhiMmPlanningSummary(hass,scope){
  const reply=await hass.callWS({type:'call_service',domain:'rhi_planning',service:'get_overview',service_data:{owner:scope.owner,asset_ids:scope.asset_ids},return_response:true});
  const data=reply?.response;
  if(!data||typeof data.complete!=='boolean'||!data.summary)return {status:'unknown'};
  const watch=typeof data.status_entity_id==='string'&&data.status_entity_id.startsWith('sensor.')?data.status_entity_id:null;
  const due=data.summary.next_due;
  if(due&&typeof due.title==='string'&&typeof due.at==='string'&&['start','deadline'].includes(due.time_kind)){
    return {status:'due',title:due.title,at:due.at,kind:due.time_kind,overdue:due.overdue===true,watch};
  }
  return {status:data.complete?'empty':'unknown',watch};
}


// The Core Planning timestamp is offset-aware and its site timezone is the
// only canonical display timezone. Never silently reinterpret it as the device
// browser's timezone or invent a start from an owner's deadline.
function rhiMmSiteDateTime(hass,at){
  if(typeof at!=='string'||!/(?:Z|[+-]\d{2}:\d{2})$/.test(at))return '—';
  const zone=hass?.config?.time_zone;
  if(typeof zone!=='string'||!zone.trim())return '—';
  const date=new Date(at);
  if(!Number.isFinite(date.getTime()))return '—';
  try{
    return new Intl.DateTimeFormat(hass?.locale?.language||hass?.language||'en',
      {dateStyle:'medium',timeStyle:'short',timeZone:zone}).format(date);
  }catch{return '—';}
}

// Official Home Assistant Options Flow is the only configuration transaction
// authority. No local store or device discovery: this is a thin typed route to
// the existing integration wizard (the same backend as Configure).
const RHI_MM_OPTION_ACTIONS=Object.freeze(new Set([
  'complete_setup','dell_add','device_add','device_settings','device_edit','device_assign','device_unassign','device_remove',
  'add_room','rename_room','edit_room','remove_room',
  'guided_activity','add_activity','quick_edit_activity','edit_activity','activity_devices','remove_activity',
  'cec_device','cec_activity','tv_wake','harmony_owner','speech_endpoint','expert_yaml','yaml','script_defaults','script_step','button_mapping','macro_manage'
]));
async function rhiMmEntry(hass){
  if(hass?.user?.is_admin!==true)throw new Error('Multimedia admin permission required');
  if(typeof hass.callWS!=='function'||typeof hass.callApi!=='function')
    throw new Error('Native HA configuration API unavailable');
  const entries=await hass.callWS({type:'config_entries/get',domain:'rhi_multimedia'});
  const matched=Array.isArray(entries)?entries.filter(e=>
    e?.domain==='rhi_multimedia'&&e.supports_options===true&&
    typeof e.entry_id==='string'&&e.entry_id):[];
  if(matched.length!==1)throw new Error('Multimedia Options Flow unavailable');
  return matched[0].entry_id;
}
async function rhiMmDiagnosticExport(hass,roomId=''){
  const entryId=await rhiMmEntry(hass);
  const response=await hass.callApi('GET','diagnostics/config_entry/'+encodeURIComponent(entryId));
  const data=response?.data;
  if(!data||data.identity?.domain!=='rhi_multimedia'||data.identity.config_entry_id!==entryId)
    throw new Error('Invalid Multimedia diagnostics response');
  // Only Multimedia's own privacy-safe diagnostic payload, never HA's
  // surrounding system information, other integrations or issue registry.
  if(!roomId)return data;
  if(!data.configuration?.room_ids?.includes(roomId))throw new Error('Unknown Multimedia diagnostics room');
  const scoped={identity:data.identity,ux:data.ux,build_handoff:data.build_handoff,
    publication:data.publication,configuration:{room_ids:[roomId]},scope:roomId};
  const onlyRoom=source=>source&&Object.prototype.hasOwnProperty.call(source,roomId)?{[roomId]:source[roomId]}:{};
  for(const key of ['execution','target_readback','source_readback','last_controls','last_attempts','attention_events'])
    scoped[key]=onlyRoom(data[key]);
  for(const key of ['harmony_ownership','configured_activities','activity_routes'])
    scoped.configuration[key]=onlyRoom(data.configuration[key]);
  const linked=new Set(Object.values(scoped.source_readback[roomId]||{}).map(d=>d.entity));
  scoped.discovery={origin:data.discovery?.origin,supported_candidates:(data.discovery?.supported_candidates||[]).filter(d=>linked.has(d.entity))};
  return scoped;
}
async function rhiMmOptionsBegin(hass,{action,room='',activity='',scope='',id='',
  phase='',operation='',index=null,device='',stepType='',asset=''}){
  if(hass?.user?.is_admin!==true)
    throw new Error('Multimedia admin permission required');
  if(typeof hass.callWS!=='function'||typeof hass.callApi!=='function')
    throw new Error('Native HA configuration API unavailable');
  if(!RHI_MM_OPTION_ACTIONS.has(action))
    throw new Error('Unsupported Multimedia settings action');
  const entryId=await rhiMmEntry(hass);
  let step=await hass.callApi('POST','config/config_entries/options/flow',
    {handler:entryId});
  const advance=async(expected,data)=>{
    if(step?.type!=='form'||step.step_id!==expected||typeof step.flow_id!=='string')
      throw new Error('Unexpected Multimedia Options Flow step');
    step=await hass.callApi('POST',`config/config_entries/options/flow/${encodeURIComponent(step.flow_id)}`,data);
  };
  // Server evaluates every step and may return the same form with errors.
  // In that case expose the exact server form, never skip its validation.
  try{
    // HA validates the current form's schema. Route contextual card actions
    // through the existing Assisted selector while retaining two entry choices.
    if(action==='complete_setup')await advance('init',{action:'complete_setup'});
    else if(action==='yaml')await advance('init',{action:'yaml'});
    else{
      await advance('init',{action:'assisted'});
      await advance('assisted',{task:action});
    }
    if(action==='expert_yaml'){
      if(!['room','device','activity'].includes(scope)||typeof room!=='string'||!room||
         (scope==='room'&&id)||(scope!=='room'&&(!id||typeof id!=='string')))
        throw new Error('Expert YAML requires a specific configured object');
      await advance('expert_target',{scope,room,id});
    }
    if(asset&&step?.step_id==='device_select')await advance('device_select',{device:asset});
    if(room&&step?.step_id==='existing_room')await advance('existing_room',{room});
    if(activity&&step?.step_id==='existing_activity')await advance('existing_activity',{activity});
    // Direct per-device Add / Edit still uses the official HA Options Flow.
    // Never infer an action or write from the browser. If the backend form
    // has changed, stop at the form instead of guessing an alternative path.
    if(action==='script_step'&&step?.step_id==='script_step'&&
       ['steps','stop_steps'].includes(phase)&&
       ['add','edit','remove','up','down'].includes(operation)&&
       Number.isInteger(index)&&index>=0){
      await advance('script_step',{phase,operation,index:String(index)});
      if(step?.step_id==='script_detail'&&device&&stepType){
        if(!['remote_key','source','sound_mode','volume','play','pause','delay','wait_until'].includes(stepType))
          throw new Error('Unsupported Multimedia script step type');
        // For an edit the backend must still describe the expected exact
        // object; stale indices should not become edits to another device.
        if(operation==='edit'){
          const offered=step.data_schema||[];
          const serverDevice=offered.find(f=>f.name==='device')?.default;
          const serverType=offered.find(f=>f.name==='type')?.default;
          if(serverDevice!==device||serverType!==stepType)return step;
        }
        await advance('script_detail',{device,type:stepType});
      }
    }
  }catch(err){
    // A started server flow must be removed after a transport/shape failure.
    if(typeof step?.flow_id==='string'){
      try{await hass.callApi('DELETE',`config/config_entries/options/flow/${encodeURIComponent(step.flow_id)}`);}catch(_){}
    }
    throw err;
  }
  return step;
}
async function rhiMmOptionsAdvance(hass,step,data){
  if(hass?.user?.is_admin!==true||step?.type!=='form'||
     typeof step.flow_id!=='string'||typeof hass.callApi!=='function')
    throw new Error('Multimedia configuration cannot be submitted');
  return hass.callApi('POST',`config/config_entries/options/flow/${encodeURIComponent(step.flow_id)}`,data);
}
async function rhiMmOptionsCancel(hass,step){
  if(!step?.flow_id||typeof hass?.callApi!=='function')return;
  await hass.callApi('DELETE',`config/config_entries/options/flow/${encodeURIComponent(step.flow_id)}`);
}


const RHI_MM_TEXT = {
  "en": {
    "native_browse": "Browse media in Home Assistant",
    "remote_hold": "Long press",
    "remote_repeat": "Repeat key (3×)",
    "remote_hold_hint": "Hold for long press",
    "remote_timed_actions": "More key actions",
    "expert_selected": "Expert · selected object only",
    "expert_saved": "Current saved configuration",
    "expert_local_text": "Advanced YAML / JSON · selected object only",
    "expert_global_text": "Advanced preferences and complete configuration",
    "expert_heading": "Expert configuration · YAML / JSON",
    "expert_local_help": "Edit only this object's fields. Omitted optional fields are removed; other objects remain unchanged. Save or edit visually to validate in Home Assistant.",
    "expert_global_help": "Edit the complete configuration as YAML or JSON. Save applies changes; Edit visually returns to the same draft.",
    "expert_visual": "Edit visually",
    "expert_undo": "Undo YAML edits",
    "expert_validation_stale": "Last validation — changes not yet checked",
    "expert_attention": "Configuration needs attention",
    "expert_recheck": "Select Save to recheck the edited configuration.",
    "expert_correct": "Changes are not saved. Correct the items below, then select Save again.",
    "expert_fix": "Fix",
    "expert_details": "Technical details",
    "settings_post_power_delay": "After actual Power On",
    "failed_step": "Failed at",
    "execution_trace": "Execution steps",
    "trace_truncated": "Only the latest 64 steps are shown",
    "trace_phase_start": "Start",
    "trace_phase_steps": "Actions",
    "trace_phase_stop_steps": "Stop actions",
    "trace_phase_retire": "Power down",
    "trace_phase_verify": "Verify",
    "trace_result_pending": "In progress",
    "trace_result_observed": "Native HA readback observed",
    "trace_result_already_ready_or_passive": "Already ready or passive; no new power command",
    "trace_result_submitted_unverified": "Submitted; physical outcome not independently verified",
    "trace_result_command_completed": "Command completed; target proof separate",
    "trace_result_retained_shared_owner": "Retained: another room owns this device",
    "trace_result_retained_external_owner": "Retained: external controller owns this device",
    "trace_result_already_off": "Already off; no command sent",
    "trace_result_retained_shared_cec_or_owner": "Retained: shared device or HDMI-CEC ownership",
    "trace_result_cec_delegated_unverified": "Delegated to HDMI-CEC; outcome not independently verified",
    "trace_result_skipped_unsafe_replay": "Skipped to avoid unsafe replay",
    "trace_result_failed": "Failed",
    "trace_result_interrupted": "Interrupted",
    "trace_result_attention": "Native target mismatch",
    "trace_result_completed": "Completed; review native readback",
    "reserved_by": "Reserved by",
    "activity_off": "Activity Off",
    "all_off": "All Off",
    "repair_activity": "Repair activity",
    "media_unknown": "Media details unavailable",
    "source_unknown": "Source unknown",
    "playback_progress": "Reported playback progress",
    "seek": "Seek playback",
    "device_basic_actions": "Basic device actions",
    "settings_button_mapping": "Assign activity buttons",
    "settings_macro_shortcuts": "Manage one-touch macros",
    "settings_no_mapping": "No button assignment configured.",
    "settings_no_macro": "No named macros configured.",
    "settings_step_count": "steps",
    "role_display": "Screen",
    "role_receiver": "Audio zone",
    "role_amplifier": "Audio zone",
    "role_player": "Media player",
    "role_source": "Media source",
    "role_remote": "Remote control",
    "state_paused": "Paused",
    "state_standby": "Standby",
    "state_buffering": "Buffering",
    "room_attention_detail": "Check this room’s devices or activity.",
    "product_specs": "Product specifications",
    "spec_screen_inches": "Screen (inches)",
    "spec_panel": "Panel",
    "spec_resolution": "Resolution",
    "spec_amplified_channels": "Amplified channels",
    "spec_subwoofer_outputs": "Subwoofer outputs",
    "spec_hdmi_inputs": "HDMI inputs",
    "spec_hdmi_outputs": "HDMI outputs",
    "spec_touch_points": "Touch points",
    "available_room_controls": "Available in this room",
    "product_details": "Product details",
    "setup_editor": "Configure Multimedia",
    "setup_continue": "Next",
    "setup_cancel": "Cancel",
    "setup_saved": "Multimedia configuration saved; await native device status refresh",
    "setup_flow_failed": "Home Assistant did not complete the configuration request. Check the connection and open Robotix Multimedia → Configure under Devices & services.",
    "setup_missing_entry": "Robotix Multimedia has no usable configuration entry. Open Home Assistant → Settings → Devices & services → Robotix Multimedia.",
    "setup_flow_changed": "The Home Assistant configuration step changed. Cancel and reopen Robotix Multimedia → Configure to review the current settings.",
    "setup_api_unavailable": "This Home Assistant client cannot access the native configuration API. Refresh Home Assistant or use Robotix Multimedia → Configure.",
    "setup_permission_required": "An active Home Assistant administrator account is required to edit Multimedia settings.",
    "setup_field_unsupported": "Field requires native Home Assistant configuration",
    "setup_edit_activity": "Quick edit",
    "setup_expert_yaml": "Expert · YAML",
    "illustrative_device_art": "Illustrative product image",
    "product_image_details": "View device image",
    "setup_expert_yaml_all": "Expert YAML · All Multimedia",
    "setup_more_actions": "More settings",
    "setup_edit_cast": "Full edit",
    "setup_remove_activity": "Delete activity",
    "setup_add_activity": "Add activity",
    "setup_guided_activity": "Create an experience",
    "setup_edit_location": "Room / floor",
    "setup_edit_devices": "Devices / roles",
    "setup_remove_room": "Delete room",
    "setup_add_room": "Add room",
    "diag_actual": "Actual native readback",
    "diag_device_unavailable": "Native endpoint unavailable",
    "diag_not_selected": "Foundation selection no longer valid",
    "source_repair_action": "Review device binding",
    "source_repair_hint": "Review this exact device in Multimedia Settings → Device binding. If its native source is no longer published, inspect that source in RHI Foundation → Configure → Multimedia. Review never sends hardware commands.",
    "settings_device_native_settings": "Device binding, HDMI-CEC & Wake-on-LAN",
    "diag_devices_attention": "Device attention",
    "recommend_recover": "Recommended action: Recover activity",
    "recommend_review_foundation": "Recommended action: Review Foundation device selection",
    "recommend_inspect_sources": "Recommended action: Check unavailable devices",
    "diag_asset_id": "Logical asset",
    "diag_source": "Native HA source",
    "diag_provider": "Source integration",
    "diag_command_allowed": "Permitted",
    "diag_command_blocked": "Blocked",
    "verified_model": "Native-verified model",
    "last_attempt": "Last activity attempt",
    "last_control": "Last direct command",
    "native_features": "Native HA feature bitmask",
    "native_readback_at": "Native readback at",
    "readback_quality": "Native readback evidence",
    "readback_provider_optimistic": "Provider-reported; independent physical confirmation unavailable",
    "readback_native_ha_state": "Home Assistant source state",
    "readback_network_connectivity": "Network connectivity (not OS readiness)",
    "wh_computer": "Computer",
    "wh_network_address": "Native network address",
    "wh_network_readiness": "Network connectivity only; operating system readiness is not verified.",
    "wh_computer_agent": "Computer media companion (optional)",
    "wh_windows_native": "Native Windows management",
    "wh_windows_help": "Configure a restricted HTTPS/JEA endpoint on this exact PC. No permanent Windows agent.",
    "wh_windows_computer_name": "Windows computer name",
    "wh_windows_endpoint": "Restricted JEA endpoint",
    "wh_windows_credential_ref": "HA secret reference",
    "wh_windows_ca_file": "Trusted CA PEM filename",
    "wh_windows_apps": "Application IDs (comma-separated)",
    "wh_windows_secret_help": "Credentials stay in Home Assistant secrets.yaml; never paste a password here.",
    "wh_pc_shutdown": "Shutdown command",
    "wh_pc_restart": "Restart command",
    "wh_pc_launch": "Launch application command",
    "wh_pc_session": "Session state sensor",
    "wh_pc_process": "Process count sensor",
    "wh_pc_io_help": "Select the exact preconfigured commands and sensors of this PC. No automatic shutdown or launch; observed session/process state is distinct from network and media availability.",
    "computer_shutdown": "Shut down PC",
    "computer_restart": "Restart PC",
    "computer_launch": "Launch application",
    "wh_pc_application_id": "Application ID",
    "wh_pc_keys": "Computer keyboard keys (optional)",
    "wh_pc_keys_help": "Assign explicit native button commands. A current unlocked session is required.",
    "wh_pc_application_help": "Enter a stable name, then select both native launch and process endpoints.",
    "wh_pc_application": "Activity application",
    "wh_pc_default": "Default computer readiness",
    "pc_os_readiness": "Windows OS identity",
    "pc_session_readiness": "Unlocked session",
    "pc_application_readiness": "Running application",
    "pc_readiness_unconfirmed": "Not confirmed",
    "wh_no_agent": "No computer agent",
    "wh_agent_help": "Select the HASS.Agent endpoint of this exact PC. Activities wait for media-agent availability, not OS or app readiness.",
    "readback_unapproved": "Source selection is not approved",
    "setup_native_route_only": "TV/receiver input routing — no separate native player assigned",
    "remote_navigation": "Navigation",
    "remote_media": "Channels and playback",
    "remote_numbers": "Number keypad",
    "remote_apps": "Apps and colour keys",
    "remote_more": "Other remote keys",
    "harmony_owner": "Harmony control",
    "harmony_scope": "Harmony owns the declared endpoints while active or unverified. Stop the hub to use overlapping Premium activities.",
    "harmony_activity": "Harmony activity",
    "harmony_confirmed": "Harmony hub confirmed its activity. Individual physical devices are not independently verified.",
    "harmony_unavailable": "Harmony activity unavailable",
    "multimedia": "Multimedia",
    "overview": "Overview",
    "rooms": "Rooms",
    "activities": "Activities",
    "insights": "Insights",
    "devices": "Devices",
    "diagnostics": "Diagnostics",
    "overview_title": "Multimedia Overview",
    "hero_overview": "Your multimedia rooms and activities, all in one place.",
    "hero_rooms": "Choose a room to see its activity, availability and controls.",
    "hero_activities": "Arrange activities, devices and source routes by room.",
    "hero_devices": "See which selected devices are available and where they belong.",
    "hero_diagnostics": "Understand readback, connection issues and recovery needs.",
    "hero_art_multimedia": "Bright contemporary living room with a home cinema",
    "hero_art_activities": "Illustrated screen, receiver and media source routing",
    "hero_art_insights": "Illustrated AV diagnostics and connection health",
    "room": "ROOM",
    "activity": "ACTIVITY",
    "settings": "Settings",
    "discovery": "Discovery",
    "settings_profiles": "Profiles",
    "settings_floor_rooms": "Floors & Rooms",
    "whole_home_setup": "Configure entire home",
    "whole_home_draft": "Configure floors, rooms, devices and activities in one session, then Save once.",
    "whole_home_unsaved": "Unsaved draft",
    "whole_home_ha_floor": "Floors and Areas are managed by Home Assistant. Select the real HA Area for each room; device candidates come only from Foundation.",
    "whole_home_summary": "Current draft",
    "whole_home_review": "Review everything & Save",
    "whole_home_advanced": "Advanced native connections",
    "whole_home_back": "Back to home setup",
    "copy_yaml": "Copy YAML",
    "paste_yaml": "Paste YAML",
    "copy_issues": "Copy issues",
    "copy_issues_manual": "Copy issue details manually",
    "copy_diagnostics": "Copy diagnostics",
    "clipboard_empty_copy": "Nothing to copy.",
    "clipboard_copied": "Copied.",
    "clipboard_unavailable": "Clipboard unavailable. Select and copy the text manually.",
    "clipboard_empty": "Clipboard is empty.",
    "clipboard_pasted": "Pasted. Changes are not saved.",
    "clipboard_manual_paste": "Paste directly into the text field.",
    "whole_home_leave_warning": "Configuration is not yet saved. Use Review & Save or Cancel before leaving.",
    "whole_home_leave_title": "Unsaved changes",
    "whole_home_keep_editing": "Keep editing",
    "whole_home_discard_open": "Discard and open",
    "whole_home_review_save": "Save",
    "whole_home_busy": "Configuration request in progress; wait for Home Assistant to finish.",
    "power_not_approved": "Device not approved in Foundation",
    "power_not_supported": "No supported native power command",
    "choose_devices": "Choose devices",
    "tune_actions": "Tune actions & order",
    "startup_position": "Startup position",
    "move_step_up": "Move this action earlier",
    "move_step_down": "Move this action later",
    "floor_missing_help": "No native Home Assistant floor is published for this room. Check its HA Area and Floor assignment; Multimedia does not invent a location.",
    "settings_later": "Later",
    "settings_yaml": "YAML",
    "settings_edit_all_yaml": "Edit YAML",
    "settings_expected": "Target",
    "settings_no_steps": "No script steps configured",
    "settings_default_delay": "Default delay",
    "settings_edit_steps": "Edit steps",
    "settings_edit_step": "Edit",
    "settings_add_step": "Add action",
    "settings_remove_activity": "Remove activity",
    "settings_remove_room": "Remove room",
    "settings_activity_shortcuts": "Activity shortcuts",
    "activity_button_home": "Home",
    "activity_button_guide": "Guide",
    "activity_button_channel_up": "Channel +",
    "activity_button_channel_down": "Channel −",
    "activity_button_volume_up": "Volume +",
    "activity_button_volume_down": "Volume −",
    "activity_button_mute": "Mute",
    "activity_button_ok": "OK",
    "activity_button_back": "Back",
    "activity_button_info": "Info",
    "favorite": "Favorite",
    "settings_wait_timeout": "timeout",
    "script_action_remote_key": "Remote button",
    "script_action_source": "Input",
    "script_action_sound_mode": "Sound mode",
    "script_action_volume": "Volume",
    "wh_msg_existing_device": "Choose the existing Home Assistant device.",
    "wh_msg_native_room": "Choose the room in Home Assistant.",
    "wh_msg_exact_discovered": "Link the exact discovered device.",
    "wh_msg_verified_input": "Choose a verified native input for this activity.",
    "wh_msg_selected_object": "Only the selected object can change.",
    "wh_msg_unknown_room": "Unknown room",
    "wh_msg_delay": "Delay must be 0–30000 ms",
    "wh_msg_configured_room": "Choose a configured room",
    "wh_msg_unknown_discovered": "Unknown discovered device",
    "wh_msg_room_device": "Choose an existing room device",
    "wh_msg_default_delay": "Default delay must be 0–30000 ms",
    "wh_msg_area_length": "Room Area name must be 1–80 characters",
    "wh_msg_area_unregistered": "Area is not registered in HA",
    "wh_msg_defined_area": "Choose a defined Room Area",
    "wh_msg_compatible": "Choose an exact compatible native device",
    "wh_msg_already_assigned": "This device is already assigned to the room",
    "wh_msg_existing_physical": "This device belongs to an existing physical identity; review its shared assignment",
    "wh_msg_foundation_not_selected": "This exact native device is not selected in Foundation",
    "wh_msg_power_behaviour": "Unknown power behaviour",
    "wh_msg_wake_mode": "Unknown Wake-on-LAN mode",
    "wh_msg_wake_authority": "WOL requires an authorized native media device",
    "wh_msg_harmony_power": "Harmony hub power is only available through native activity control",
    "wh_msg_no_verified_mac": "No verified native MAC published for this exact source. Check its HA Device Registry and current Foundation binding.",
    "wh_msg_choose_mac": "Choose an exact verified native MAC before enabling WOL",
    "wh_msg_mac_match": "MAC must match the current native HA Device Registry for this exact source",
    "wh_msg_ipv4": "Enter a valid IPv4 destination or leave empty for default broadcast",
    "wh_msg_enable_wake": "Enable WOL first",
    "wh_msg_udp_port": "UDP port must be 1–65535",
    "wh_msg_one_device": "At least one device must remain selected",
    "wh_msg_volume": "Volume must be 0–1",
    "wh_msg_timeout": "Timeout must be 1–300 s",
    "wh_msg_unsupported_input": "Unsupported editor input",
    "wh_msg_outside_scope": "This issue is outside the selected object. Open its own Settings.",
    "wh_msg_unrenderable": "No renderable imported configuration. Correct YAML syntax or structure first.",
    "wh_msg_raw_pending": "Validate or discard advanced YAML edits before changing GUI configuration.",
    "wh_msg_invalid_config": "Invalid advanced configuration",
    "wh_msg_invalid_json": "Advanced configuration must be valid JSON",
    "wh_msg_no_suggestions": "No safe native room suggestions available",
    "wh_msg_setup_preserved": "Existing setup preserved; review the listed source exceptions",
    "wh_msg_exact_room": "Choose the exact room before reviewing source access",
    "wh_msg_exact_device": "Choose the exact discovered device first",
    "wh_msg_ambiguous_binding": "Ambiguous or missing room binding. Review the native source and room assignments.",
    "wh_msg_no_reviewable": "No exact current native link can be safely reviewed. Inspect device/provider in Discovery.",
    "wh_msg_room_first": "Choose a room first",
    "wh_msg_not_assigned": "This device is not assigned to this room",
    "wh_msg_device_used": "This device is used in an activity. Remove or update the activity first",
    "wh_msg_unknown_selected": "Unknown selected device",
    "wh_msg_none_unassigned": "No devices unassigned: ",
    "wh_msg_room_assignment": "Choose a room for assignment",
    "wh_msg_unknown_selected_logical": "Unknown selected logical device",
    "wh_msg_none_assigned": "No devices assigned: ",
    "wh_msg_create_room_first": "Create a room before assigning a source",
    "wh_msg_unknown_logical": "Unknown logical device",
    "wh_msg_identity_changed": "Foundation source identity changed; reopen configuration",
    "wh_msg_room_name": "Enter a valid room name",
    "wh_msg_room_exists": "Room already exists",
    "wh_msg_registered_area": "Choose a registered HA Area",
    "wh_msg_area_name": "Enter a valid Room Area name",
    "wh_msg_area_exists": "Room Area already exists",
    "wh_msg_unknown_area": "Unknown Room Area",
    "wh_msg_unassign_area": "Unassign the Room Area from devices and activities first",
    "wh_msg_select_room": "Select a room first",
    "wh_msg_supported_source": "Choose a Foundation-supported source",
    "wh_msg_conflicting_candidates": "Conflicting Foundation candidates for this native entity. Review the source in Foundation before linking.",
    "wh_msg_native_assigned": "This native device is already assigned to the room",
    "wh_msg_speech_source": "Choose the existing speech-capable source for this shared device",
    "wh_msg_used_activity": "Device is used by an activity. Remove it from that activity first.",
    "wh_msg_activity_name": "Enter an activity name",
    "wh_msg_activity_exists": "Activity already exists",
    "wh_msg_video_screen": "Video activities require a native screen in this room",
    "wh_msg_tv_receiver": "Select a configured TV or receiver for this activity",
    "wh_msg_player_console": "Choose one native player or console source from this room",
    "wh_msg_offered_input": "Choose an input that the selected native TV or receiver actually offers",
    "wh_msg_music_play": "Choose a native media player with real Play support for music",
    "wh_msg_activity_device": "Choose a native device for the activity",
    "wh_msg_activity_devices": "Choose activity devices first",
    "wh_msg_not_linked": "Selected devices were not assigned to this room",
    "wh_msg_all_linked": "All selected devices are already assigned to this room",
    "related_native_roles": "Related native roles",
    "wh_ambiguous_binding": "Multiple saved roles match this native device. Review its room assignments before changing them.",
    "script_action_mute": "Mute / Unmute",
    "script_action_play": "Play",
    "script_action_pause": "Pause",
    "script_action_delay": "Wait",
    "script_action_wait_until": "Wait until",
    "settings_add_stop_step": "Add stop command",
    "settings_automatic_start": "Automatic start",
    "settings_ensure_ready": "Power on / check ready",
    "settings_cec_wake": "HDMI-CEC wake, verify readiness",
    "settings_automatic_stop": "Automatically power down when no other activity needs this device",
    "settings_stop_actions": "Stop commands",
    "settings_delay_inherited": "Default",
    "settings_delay_override": "Override",
    "insights_explainer": "See which room needs help and what you can safely do.",
    "insights_attention": "Needs attention",
    "insights_unavailable": "A device is unavailable or not approved.",
    "insights_devices_not_approved": "device(s) need Foundation approval",
    "insights_devices_offline": "native device(s) are offline",
    "insights_review_device": "Review native device",
    "insights_review_route": "Review activity route",
    "insights_native_offline_help": "The native provider is unavailable. Inspect the exact device and its Home Assistant status; do not change an unrelated Foundation binding.",
    "insights_route_help": "The reported native input differs from the activity target. Review that activity's exact source route; no automatic HDMI routing is inferred.",
    "insights_target_mismatch": "The observed state differs from the activity target.",
    "insights_no_issue": "No problem reported by Multimedia.",
    "insights_open_room": "Open room",
    "insights_details": "Details and diagnostic evidence",
    "settings_save": "Save",
    "settings_rooms_hint": "Manage rooms and their devices",
    "settings_devices_hint": "Manage each device once, including unassigned devices",
    "settings_activities_hint": "TV, music, games and other activities",
    "settings_discovery_hint": "Find supported devices, then add or assign them to a room. Save when finished.",
    "settings_open_discovery": "Open device discovery",
    "settings_admin_help": "Ask your Home Assistant administrator to configure devices.",
    "settings_correct_draft": "Draft not saved. Correct the issue below and try again.",
    "settings_unsaved": "Unsaved changes",
    "settings_native_details": "Device and input details",
    "settings_apply_draft": "Apply to draft",
    "settings_cancel_draft": "Cancel all changes",
    "settings_empty": "Nothing configured yet",
    "settings_unassigned": "Without floor",
    "remote_buttons": "Buttons",
    "remote_minimal": "Minimal",
    "remote_enter": "Enter",
    "remote_text": "Text",
    "remote_text_unavailable": "Text input is not supported by this native device.",
    "remote_text_placeholder": "Type into the focused TV field",
    "remote_text_send": "Send text",
    "remote_not_supported": "This device does not provide these remote keys.",
    "hero_settings": "Configure rooms, devices and activity scripts.",
    "hero_insights": "See what worked, what failed and what can be safely recovered.",
    "manage": "Manage rooms and activities",
    "context": "Context",
    "events": "Events",
    "notifications": "Notifications",
    "planning": "Planning",
    "refresh": "Refresh",
    "collapse": "Collapse",
    "shared_unavailable": "Shared card unavailable",
    "loading": "Loading…",
    "overdue": "Overdue",
    "deadline": "Deadline",
    "no_upcoming": "No upcoming activity",
    "plan_unknown": "Planning evidence unavailable",
    "backend_unavailable": "Backend unavailable",
    "not_published": "Not published",
    "not_ready": "Multimedia backend not ready",
    "setup_help": "Complete Foundation's Multimedia device selection, configure your room in Multimedia, then refresh this dashboard.",
    "configured_rooms": "Visible rooms",
    "active": "Active",
    "activity_state": "Backend activity state",
    "playback": "Playback",
    "playing_readback": "Native playing readback",
    "attention": "Attention",
    "review_rooms": "Rooms requiring review",
    "partial_rooms": "Some room statuses are unavailable or ambiguous.",
    "rooms_activities": "Rooms & activities",
    "floor_navigation": "Filter rooms by floor",
    "all_floors": "All floors",
    "compact_room_help": "Choose a floor, then open only the room you need. Actual status stays visible.",
    "no_floor_rooms": "No rooms on this floor",
    "choose_other_floor": "Select another floor or all floors.",
    "error_detail": "Technical error details",
    "device_unavailable": "Device unavailable",
    "setup_rooms": "Room, devices & activities",
    "setup_help_short": "Review existing links and activity routes. Make changes through the native Multimedia configuration.",
    "setup_devices": "Connected devices",
    "setup_activity": "Activity configuration",
    "setup_manage": "Manage configuration",
    "setup_room_details": "Room and controls",
    "active_first": "Active rooms first. Switch activities without choosing individual HDMI devices.",
    "all_rooms": "All rooms",
    "no_rooms": "No rooms configured",
    "create_room": "Create a Multimedia room after Foundation technical selection.",
    "no_activity": "No activity",
    "no_activities": "No activities configured",
    "stop_activity": "Stop activity",
    "recover": "Fix It / Recover",
    "cec_device": "HDMI-CEC enabled (device setting)",
    "cec_activity": "Verified HDMI-CEC link",
    "cec_skips": "Automated by HDMI-CEC",
    "target_state": "Desired state vs native readback",
    "target_expected": "Expected",
    "target_actual": "Observed",
    "target_attention": "Needs correction",
    "target_observed": "Observed in HA (not physical proof)",
    "setup_cec_devices": "Device Power On timing / HDMI-CEC",
    "setup_tv_wake": "TV Wake-on-LAN",
    "setup_harmony_owner": "Harmony / Premium ownership",
    "setup_speech_endpoint": "Speaker notifications",
    "setup_cec_activity": "Configure HDMI-CEC activity link",
    "details": "Details",
    "room_control": "Room control",
    "room_ownership": "Rooms are configured in Multimedia; source devices remain owned by their HA integrations.",
    "configure_room": "Configure a room in the Multimedia integration.",
    "now_playing": "Now playing",
    "media_ready": "Ready to play",
    "media_needs_configuration": "Needs configuration",
    "media_no_source_metadata": "This source does not publish media details",
    "media_route_unconfirmed": "Device playback observed — room route not confirmed",
    "media_artwork": "Media artwork",
    "artist_unknown": "Artist not published",
    "no_playback": "No confirmed playback",
    "playback_help": "Playback is shown only when a configured source reports playing.",
    "volume_unknown": "Volume not published",
    "on": "On",
    "off": "Off",
    "volume_down": "Volume −",
    "volume_up": "Volume +",
    "play": "Play",
    "pause": "Pause",
    "stop": "Stop",
    "previous": "Previous",
    "next": "Next",
    "input": "Input",
    "sound_mode": "Sound mode",
    "volume": "Volume",
    "mute": "Mute",
    "unmute": "Unmute",
    "add_player": "Add player",
    "leave_group": "Leave group",
    "unavailable": "Unavailable",
    "select": "Select",
    "remote_keys": "Remote keys",
    "shared_source": "Shared source",
    "native_area": "Registered HA area",
    "used_in": "Used in",
    "grouped": "Grouped",
    "players": "players",
    "device_controls": "Device controls",
    "connected_devices": "Connected devices",
    "connected": "Connected",
    "native_device": "Open media controls",
    "routes": "Input routes",
    "no_routes": "No explicit routes",
    "route_help": "Select the available physical inputs in Multimedia configuration.",
    "activities_help": "Only configured activities and backend-approved source paths are actionable.",
    "no_active_activity": "No active activity",
    "devices_roles": "Devices & roles",
    "device_help": "Selected in Foundation, then assigned to rooms and activities by Multimedia.",
    "device": "Device",
    "role_room": "Role / room",
    "native_state": "Native state",
    "approved": "Approved",
    "review": "Review",
    "no_devices": "No devices",
    "no_bound": "No devices are bound in Multimedia.",
    "runtime_diagnostics": "Runtime diagnostics",
    "diag_help": "Backend-owned phase, readback and Foundation binding results.",
    "phase": "Execution phase",
    "approvals": "Foundation source approvals",
    "valid": "Valid",
    "confirmed_playback": "Confirmed playback",
    "not_confirmed": "Not confirmed",
    "technical": "Technical source identities",
    "playing": "Playing",
    "idle": "Idle",
    "unknown": "Unknown",
    "starting": "Starting",
    "stopping": "Stopping",
    "ready": "Ready",
    "recovery": "Recovery required",
    "error": "Error",
    "action_unavailable": "Action unavailable. Check selected devices and native capabilities.",
    "waiting": "Waiting for the result of this command…",
    "confirmed": "Backend confirmed this command.",
    "submitted": "Command submitted. Physical result is not confirmed.",
    "failed": "Command completed with unconfirmed devices.",
    "cancelled": "Command interrupted by a newer request.",
    "result_unknown": "No matching command result returned. Check actual device state.",
    "wh_manage_areas": "Create, edit or remove floors and Areas in Home Assistant",
    "wh_enable_controls": "Enable native Premium controls after Review & Save",
    "wh_auto_wol": "Automatic · use configured WoL for Power On",
    "wh_global_delay": "Default delay between activity steps (ms)",
    "wh_review_one_link": "Review this device link (one-device test)",
    "wh_native_no_wol": "Use native HA power-on (no WoL override)",
    "wh_choose_actual": "Choose the actual device for this role",
    "wh_wol_lan": "Wake-on-LAN · MAC + optional LAN IPv4",
    "wh_native_identity": "Native identity and related entities",
    "wh_subdivisions": "Room Areas (optional subdivisions)",
    "wh_step_actions": "Actions and sequence",
    "wh_open_native": "Open native Home Assistant player",
    "wh_wol_optional": "Wake-on-LAN · optional per device",
    "wh_actual_input": "Select actual source / HDMI input",
    "wh_cec_enabled": "HDMI-CEC enabled for this device",
    "wh_dell_registrations": "Local Dell display registrations",
    "wh_open_settings": "Open Rooms & Devices in Settings",
    "wh_compatible_native": "Select compatible native device",
    "wh_discovery_heading": "Device discovery & assignment",
    "wh_mac_verified": "MAC address (verified native)",
    "wh_choose_input": "Choose verified native input",
    "wh_categories": "Multimedia object categories",
    "wh_unassign_selected": "Unassign selected from room",
    "wh_foundation_source": "Foundation supported source",
    "wh_ipv4_optional": "Destination IPv4 (optional)",
    "wh_native_home_area": "Home Assistant room",
    "wh_choose_discovered_source": "Choose a discovered source",
    "wh_activity_method": "Activity setup",
    "wh_create_activity": "Create configured activity",
    "wh_advanced_activity": "Advanced activity settings",
    "wh_select_discovered": "Select a discovered device",
    "wh_review_permission": "Review control permission",
    "wh_assigned_room": "Assigned to selected room",
    "wh_step_devices": "Devices involved",
    "wh_edit_cast_order": "Edit devices and startup order",
    "wh_native_wake": "Native / configured wake",
    "wh_wait_state": "Wait for actual HA state",
    "wh_temporarily_unavailable": "Temporarily unavailable",
    "wh_assign_selected": "Assign selected devices",
    "wh_verified_mac": "Use verified native MAC",
    "wh_choose_mac": "Choose exact native MAC",
    "wh_unassign_room": "Unassign from this room",
    "wh_assign_supported": "Assign supported device",
    "wh_route_target": "TV / receiver for route",
    "wh_passive": "Passive · observe only",
    "wh_ha_floor_area": "Native HA Floor / Area",
    "wh_advanced_room": "Advanced room settings",
    "wh_cec_policy": "HDMI-CEC device policy",
    "wh_native_device_identity": "Native device identity",
    "wh_passive_observe": "Passive (observe only)",
    "wh_stop_actions": "Stop / All Off actions",
    "wh_cec_relationships": "HDMI-CEC relationships",
    "wh_action_editor": "Detailed action editor",
    "wh_no_displays": "No registered displays",
    "wh_receiver_zone": "Receiver / Audio zone",
    "wh_announcements": "Speaker announcements",
    "wh_verified_input": "Verified native input",
    "wh_remote_mapping": "Remote button mapping",
    "wh_link_room": "Link Multimedia room",
    "wh_wake_settings": "Device wake settings",
    "wh_foundation_candidate": "Foundation candidate",
    "wh_room_area_optional": "Room Area (optional)",
    "wh_enable_ux": "Enable Multimedia UX",
    "wh_shared_rooms": "Shared across rooms",
    "wh_after_power": "After power-on (ms)",
    "wh_shortcuts": "One-touch shortcuts",
    "wh_floor_missing": "Floor not published",
    "wh_discovered": "Discovered devices",
    "wh_destination": "Choose destination",
    "wh_choose_activity": "Choose an activity",
    "wh_discovered_device": "Discovered device",
    "wh_room_configure": "Room to configure",
    "wh_override_delay": "Override delay ms",
    "wh_approved": "Control approved",
    "wh_all_types": "All device types",
    "wh_zone": "Zone within room",
    "wh_ipv4": "Destination IPv4",
    "wh_add_start": "Add start action",
    "wh_clear_selection": "Clear selection",
    "wh_native_power": "Native power-on",
    "wh_select_device": "Select a device",
    "wh_power_behaviour": "Power behaviour",
    "wh_power_method": "Power-on method",
    "wh_add_stop": "Add stop action",
    "wh_choose_source": "Choose a source",
    "wh_assigned_rooms": "Assigned rooms",
    "wh_assign_room": "Assign to room",
    "wh_inspect_source": "Inspect source",
    "wh_home_structure": "Home structure",
    "wh_native_ha_area": "Home Assistant room",
    "wh_no_native_area": "No native area",
    "wh_rename_display": "Rename display",
    "wh_remove_display": "Remove display",
    "wh_all_supported": "All supported",
    "wh_choose_room": "Choose a room",
    "wh_new_room_area": "New Room Area",
    "wh_add_room_area": "Add Room Area",
    "wh_assign_device": "Assign device",
    "wh_remove_device": "Remove device",
    "wh_start_actions": "Start actions",
    "wh_remove_action": "Remove action",
    "wh_activity_name": "Activity name",
    "wh_not_assigned": "Not assigned",
    "wh_needs_review": "Needs review",
    "wh_display_name": "Display name",
    "wh_tv_display": "TV / Display",
    "wh_remote_hub": "Remote / Hub",
    "wh_watch_source": "Watch source",
    "wh_listen_music": "Listen music",
    "wh_add_display": "Add display",
    "wh_add_device_native": "Add device",
    "wh_device_catalog_empty": "No configured devices. Add a device or LAN display; assign a room later.",
    "wh_room_device_details": "Room settings",
    "wh_wol_testing": "Testing saved Wake-on-LAN…",
    "wh_wol_awaiting": "Waiting for native test readback",
    "wh_wol_result_not_tested": "No recorded test",
    "wh_wol_result_submitted": "Submitted; wake not confirmed",
    "wh_wol_result_native_observed": "Native wake observed; not independent physical proof",
    "wh_wol_result_native_already_ready": "Native device was already ready before test",
    "wh_wol_test_unavailable": "Native test unavailable; check saved room assignment, power mode and authorization.",
    "wh_test_saved_wol": "Test saved Wake-on-LAN",
    "wh_save_wol_first": "Save changes and reopen this device to test the saved settings.",
    "wh_clear_wol": "Clear Wake-on-LAN override",
    "wh_expert_yaml": "Expert YAML",
    "wh_configured": "Configured",
    "wh_unassigned": "Unassigned",
    "wh_classified": "Classified",
    "wh_native_mac": "Native MAC",
    "wh_volume_scale": "Volume 0–1",
    "wh_native_key": "Native key",
    "wh_whole_room": "Whole room",
    "wh_watch_hdmi": "Watch HDMI",
    "wh_available": "Available",
    "wh_room_name": "Room name",
    "wh_area_name": "Area name",
    "wh_timeout": "Timeout s",
    "wh_play_game": "Play game",
    "wh_work_on_pc": "Work on PC / SIM Racing",
    "wh_optional_display": "Display (optional)",
    "wh_no_display": "No display",
    "wh_port": "UDP port",
    "wh_delay": "Delay ms",
    "wh_watch_tv": "Watch TV",
    "wh_no_room": "No room",
    "wh_search": "Search",
    "wh_status": "Status",
    "wh_action": "Action",
    "wh_assign": "Assign",
    "wh_remove": "Remove",
    "wh_power": "Power",
    "wh_type": "Type",
    "wh_pick": "Pick",
    "wh_role": "Role",
    "wh_name": "Name",
    "wh_room": "Room",
    "wh_unreadable": "Unable to read the saved Multimedia configuration.",
    "wh_review_links": "Review exact native links without replacing rooms or starting devices.",
    "wh_no_proposals": "No unambiguous automatic room proposals. Existing rooms are preserved; create or edit a room in Settings using a real Home Assistant Area. Native source discovery remains available.",
    "wh_one_device": "One logical device per actual endpoint. Native remotes and related entities remain linked, not duplicated. Filters never delete devices.",
    "wh_no_candidates": "No supported candidates have been published yet, or no devices match these filters. Adjust filters or check Foundation discovery.",
    "wh_display_multiple": "This display is linked to multiple rooms. Verify its physical placement and remove only an incorrect room link; nothing is reassigned automatically.",
    "wh_assign_to_configure": "Assign this discovered device to the selected room to configure controls. Discovery alone never activates physical commands.",
    "wh_pick_detail": "Pick any device in the table to view exact native sources and configure its role, power and CEC.",
    "wh_no_rooms": "No rooms configured yet",
    "wh_ha_locations": "HA owns these locations. After changes in HA, reopen Multimedia Settings to load updated locations.",
    "wh_subdivision_help": "Group AV setups within one room. Room Areas do not create native HA Areas or controllers.",
    "wh_single_save": "Source binding and explicit control choice are reviewed together in one Multimedia Save; no separate Foundation wizard.",
    "wh_exact_permissions": "Allowed only for this exact currently registered Foundation/native identity; HA permissions and capabilities are rechecked before each command.",
    "wh_preserve_role": "The room role and activity references are preserved. A replacement device needs fresh control approval. No device is started.",
    "wh_no_compatible": "No compatible native device is currently discovered. Check the Home Assistant integration and refresh discovery.",
    "wh_link_missing": "Device link is missing. Choose an existing native device above.",
    "wh_link_review": "The saved link needs review. Select its current native candidate.",
    "wh_approval_pending": "Device is linked; control approval is pending.",
    "wh_linked_offline": "Device is linked but currently unavailable. Keep its identity; check native connectivity when needed.",
    "wh_passive_wol": "Passive mode disables direct power-on. Choose Native power behaviour to use WOL.",
    "wh_separate_cec_wol": "HDMI-CEC and Wake-on-LAN are separate options. Shared physical devices keep a single power and CEC policy.",
    "wh_input_help": "Only the actual native input list is selectable. HDMI/CEC cables are never guessed.",
    "wh_dell_help": "Changes are staged in this configuration until Save. Native discovery follows registration.",
    "wh_found": "Found",
    "wh_supported_devices": "supported devices",
    "wh_unassigned_draft": "unassigned in this draft",
    "wh_selected": "selected",
    "wh_review_setup": "Review proposed home setup",
    "wh_saved_link": "saved device link",
    "wh_saved_links": "saved device links",
    "wh_routes_review": "routes or locations need review",
    "wh_pending_approval": "pending command approval",
    "wh_no_longer_selected": "no longer selected in Foundation",
    "wh_native_control": "Native control",
    "wh_floor": "Floor",
    "wh_unknown_device": "Unknown device",
    "wh_native_device": "Native device",
    "wh_exact_source": "requested for this exact source",
    "wh_not_yet_approved": "not yet approved in this draft",
    "wh_candidate_missing": "current candidate not found; reselect in Devices",
    "wh_registry_review": "review exact registry identity before Save",
    "wh_unknown_provider": "unknown provider",
    "wh_area_not_assigned": "Area not assigned",
    "wh_verified_macs": "Verified MACs",
    "wh_no_mac": "none published by native HA",
    "wh_wol_help": "WOL is used automatically by the ordinary On button and activity startup if configured and approved. Test Wake-on-LAN is on the native logical HA Device. Save never sends a packet; Off stays native. Actual wake requires HA Wake-on-LAN service and fresh readback.",
    "wh_ha_owns_locations": "Floor and Area creation, rename and removal remain in Home Assistant.",
    "wh_not_in_list": "not in current native list",
    "wh_route_pending": "Input not yet verified. Checked when the device is available.",
    "wh_count_room": "room",
    "wh_count_rooms": "rooms",
    "wh_count_device": "device",
    "wh_count_devices": "devices",
    "wh_count_activity": "activity",
    "wh_count_activities": "activities",
    "capture_title": "Capture current settings",
    "capture_refresh": "Refresh active devices",
    "capture_help": "Set up your devices with their native controls first. Select the devices to capture live inputs and sound modes.",
    "capture_volume": "Include current volume",
    "capture_mute": "Include current mute state",
    "capture_create": "Create activity from current state",
    "capture_update": "Update activity from current state",
    "capture_review": "Review the proposed actions before Save. Capture does not send device commands or launch content.",
    "config_retry_save": "Stop only the affected activity if needed, then retry Save. Your draft stays here."
  },
  "nl": {
    "native_browse": "Media doorbladeren in Home Assistant",
    "remote_hold": "Lang indrukken",
    "remote_repeat": "Toets herhalen (3×)",
    "remote_hold_hint": "Houd ingedrukt voor lange druk",
    "remote_timed_actions": "Meer toetsacties",
    "expert_selected": "Expert · alleen geselecteerd object",
    "expert_saved": "Huidige opgeslagen configuratie",
    "expert_local_text": "Geavanceerd YAML / JSON · alleen geselecteerd object",
    "expert_global_text": "Geavanceerde voorkeuren en volledige configuratie",
    "expert_heading": "Expertconfiguratie · YAML / JSON",
    "expert_local_help": "Bewerk alleen de velden van dit object. Weggelaten optionele velden worden verwijderd; andere objecten blijven ongewijzigd. Sla op of bewerk visueel om te valideren in Home Assistant.",
    "expert_global_help": "Bewerk de volledige configuratie als YAML of JSON. Opslaan past wijzigingen toe; visueel bewerken keert terug naar hetzelfde concept.",
    "expert_visual": "Visueel bewerken",
    "expert_undo": "YAML-wijzigingen ongedaan maken",
    "expert_validation_stale": "Laatste validatie — wijzigingen nog niet gecontroleerd",
    "expert_attention": "Configuratie vereist aandacht",
    "expert_recheck": "Kies Opslaan om de gewijzigde configuratie opnieuw te controleren.",
    "expert_correct": "Wijzigingen zijn niet opgeslagen. Corrigeer de onderstaande punten en kies opnieuw Opslaan.",
    "expert_fix": "Corrigeren",
    "expert_details": "Technische details",
    "settings_post_power_delay": "Na daadwerkelijk inschakelen",
    "failed_step": "Mislukt bij",
    "execution_trace": "Uitgevoerde stappen",
    "trace_truncated": "Alleen de laatste 64 stappen worden getoond",
    "trace_phase_start": "Opstart",
    "trace_phase_steps": "Acties",
    "trace_phase_stop_steps": "Stopacties",
    "trace_phase_retire": "Uitschakelen",
    "trace_phase_verify": "Controleren",
    "trace_result_pending": "Bezig",
    "trace_result_observed": "Native HA-status bevestigd",
    "trace_result_already_ready_or_passive": "Al klaar of passief; geen nieuw inschakelcommando",
    "trace_result_submitted_unverified": "Verzonden; fysiek resultaat niet onafhankelijk bevestigd",
    "trace_result_command_completed": "Commando afgerond; doelstatus wordt apart getoetst",
    "trace_result_retained_shared_owner": "Behouden: andere ruimte gebruikt dit apparaat",
    "trace_result_retained_external_owner": "Behouden: externe controller beheert dit apparaat",
    "trace_result_already_off": "Al uit; geen commando verzonden",
    "trace_result_retained_shared_cec_or_owner": "Behouden: gedeeld apparaat of HDMI-CEC-eigenaarschap",
    "trace_result_cec_delegated_unverified": "Via HDMI-CEC; resultaat niet onafhankelijk bevestigd",
    "trace_result_skipped_unsafe_replay": "Overgeslagen om onveilig herhalen te voorkomen",
    "trace_result_failed": "Mislukt",
    "trace_result_interrupted": "Onderbroken",
    "trace_result_attention": "Native doelstatus wijkt af",
    "trace_result_completed": "Afgerond; controleer native status",
    "reserved_by": "Gereserveerd door",
    "activity_off": "Activiteit uit",
    "all_off": "Alles uit",
    "repair_activity": "Activiteit herstellen",
    "media_unknown": "Media-informatie ontbreekt",
    "source_unknown": "Bron onbekend",
    "playback_progress": "Gerapporteerde afspeelpositie",
    "seek": "Afspeelpositie wijzigen",
    "device_basic_actions": "Basisbediening apparaat",
    "settings_button_mapping": "Activiteitstoetsen toewijzen",
    "settings_macro_shortcuts": "One-touch macro's beheren",
    "settings_no_mapping": "Nog geen toetsen toegewezen.",
    "settings_no_macro": "Nog geen benoemde macro's ingesteld.",
    "settings_step_count": "stappen",
    "role_display": "Scherm",
    "role_receiver": "Audiozone",
    "role_amplifier": "Audiozone",
    "role_player": "Mediaspeler",
    "role_source": "Mediabron",
    "role_remote": "Afstandsbediening",
    "state_paused": "Gepauzeerd",
    "state_standby": "Stand-by",
    "state_buffering": "Bufferen",
    "room_attention_detail": "Controleer de apparaten of activiteit van deze ruimte.",
    "product_specs": "Productspecificaties",
    "spec_screen_inches": "Scherm (inch)",
    "spec_panel": "Paneel",
    "spec_resolution": "Resolutie",
    "spec_amplified_channels": "Versterkte kanalen",
    "spec_subwoofer_outputs": "Subwooferuitgangen",
    "spec_hdmi_inputs": "HDMI-ingangen",
    "spec_hdmi_outputs": "HDMI-uitgangen",
    "spec_touch_points": "Aanraakpunten",
    "available_room_controls": "Beschikbaar in deze ruimte",
    "product_details": "Productdetails",
    "setup_editor": "Multimedia configureren",
    "setup_continue": "Volgende",
    "setup_cancel": "Annuleren",
    "setup_saved": "Multimedia-configuratie opgeslagen; wacht op native statusvernieuwing",
    "setup_flow_failed": "Home Assistant heeft de configuratieaanvraag niet voltooid. Controleer de verbinding en open Robotix Multimedia → Configureren onder Apparaten en diensten.",
    "setup_missing_entry": "Er is geen bruikbare Robotix Multimedia-configuratie. Open Home Assistant → Instellingen → Apparaten en diensten → Robotix Multimedia.",
    "setup_flow_changed": "De Home Assistant-configuratiestap is gewijzigd. Annuleer en open Robotix Multimedia → Configureren om de actuele instellingen te controleren.",
    "setup_api_unavailable": "Deze Home Assistant-client heeft geen toegang tot de native configuratie-API. Herlaad Home Assistant of open Robotix Multimedia → Configureren.",
    "setup_permission_required": "Voor het wijzigen van Multimedia-instellingen is een actief Home Assistant-beheerdersaccount vereist.",
    "setup_field_unsupported": "Veld vereist native Home Assistant-configuratie",
    "setup_edit_activity": "Snel aanpassen",
    "setup_expert_yaml": "Expert · YAML",
    "illustrative_device_art": "Illustratieve productafbeelding",
    "product_image_details": "Apparaatafbeelding bekijken",
    "setup_expert_yaml_all": "Expert YAML · Heel Multimedia",
    "setup_more_actions": "Meer instellingen",
    "setup_edit_cast": "Volledig aanpassen",
    "setup_remove_activity": "Activiteit verwijderen",
    "setup_add_activity": "Activiteit toevoegen",
    "setup_guided_activity": "Activiteit instellen",
    "setup_edit_location": "Ruimte / verdieping",
    "setup_edit_devices": "Apparaten / rollen",
    "setup_remove_room": "Ruimte verwijderen",
    "setup_add_room": "Ruimte toevoegen",
    "diag_actual": "Werkelijke native status",
    "diag_device_unavailable": "Native apparaat niet beschikbaar",
    "diag_not_selected": "Foundation-selectie niet meer geldig",
    "source_repair_action": "Apparaatkoppeling nakijken",
    "source_repair_hint": "Controleer dit exacte apparaat in Multimedia Instellingen → Apparaatkoppeling. Ontbreekt de native bron, bekijk die dan in RHI Foundation → Configure → Multimedia. Nakijken stuurt geen opdrachten.",
    "settings_device_native_settings": "Apparaatkoppeling, HDMI-CEC & Wake-on-LAN",
    "diag_devices_attention": "Apparaten die aandacht vragen",
    "recommend_recover": "Aanbevolen actie: Activiteit herstellen",
    "recommend_review_foundation": "Aanbevolen actie: Apparaatselectie in Foundation nakijken",
    "recommend_inspect_sources": "Aanbevolen actie: Niet-beschikbare apparaten controleren",
    "diag_asset_id": "Logische asset",
    "diag_source": "Native HA-bron",
    "diag_provider": "Bronintegratie",
    "diag_command_allowed": "Toegestaan",
    "diag_command_blocked": "Geblokkeerd",
    "verified_model": "Native geverifieerd model",
    "last_attempt": "Laatste activiteitspoging",
    "last_control": "Laatste directe opdracht",
    "native_features": "Native HA-featurebits",
    "native_readback_at": "Native terugmelding om",
    "readback_quality": "Bewijs voor native terugmelding",
    "readback_provider_optimistic": "Status van provider; fysieke bevestiging ontbreekt",
    "readback_native_ha_state": "Status van Home Assistant-bron",
    "readback_network_connectivity": "Netwerkconnectiviteit (geen OS-readiness)",
    "wh_computer": "Computer",
    "wh_network_address": "Native netwerkadres",
    "wh_network_readiness": "Alleen netwerkconnectiviteit; de gereedheid van het besturingssysteem is niet geverifieerd.",
    "wh_computer_agent": "Computer-mediabron (optioneel)",
    "wh_windows_native": "Native Windows-beheer",
    "wh_windows_help": "Configureer een beperkt HTTPS/JEA-eindpunt op deze pc. Geen permanente Windows-agent.",
    "wh_windows_computer_name": "Windows-computernaam",
    "wh_windows_endpoint": "Beperkt JEA-eindpunt",
    "wh_windows_credential_ref": "HA-secretreferentie",
    "wh_windows_ca_file": "Vertrouwd CA PEM-bestand",
    "wh_windows_apps": "Applicatie-ID's (kommagescheiden)",
    "wh_windows_secret_help": "Bewaar credentials uitsluitend in secrets.yaml van Home Assistant; voer hier geen wachtwoord in.",
    "wh_pc_shutdown": "Shutdown-commando",
    "wh_pc_restart": "Restart-commando",
    "wh_pc_launch": "Applicatie starten",
    "wh_pc_session": "Sessiestatussensor",
    "wh_pc_process": "Processensor",
    "wh_pc_io_help": "Kies de exacte vooraf geconfigureerde commando’s en sensoren van deze pc. Geen automatische shutdown of start; sessie- en processtatus zijn apart van netwerk en media.",
    "computer_shutdown": "Pc afsluiten",
    "computer_restart": "Pc herstarten",
    "computer_launch": "Applicatie starten",
    "wh_pc_application_id": "Applicatie-ID",
    "wh_pc_keys": "Computertoetsen (optioneel)",
    "wh_pc_keys_help": "Wijs expliciete native knopcommando’s toe. Een actuele ontgrendelde sessie is vereist.",
    "wh_pc_application_help": "Voer een stabiele naam in en kies beide native endpoints voor starten en processtatus.",
    "wh_pc_application": "Applicatie voor activiteit",
    "wh_pc_default": "Standaard pc-readiness",
    "pc_os_readiness": "Windows OS-identiteit",
    "pc_session_readiness": "Ontgrendelde sessie",
    "pc_application_readiness": "Actieve applicatie",
    "pc_readiness_unconfirmed": "Niet bevestigd",
    "wh_no_agent": "Geen computeragent",
    "wh_agent_help": "Kies het HASS.Agent-endpoint van deze pc. Activiteiten wachten op de mediabron, niet op OS- of applicatiereadiness.",
    "readback_unapproved": "Bronselectie niet goedgekeurd",
    "setup_native_route_only": "TV-/receiverbronroute — geen afzonderlijke native speler toegewezen",
    "remote_navigation": "Navigatie",
    "remote_media": "Kanalen en afspelen",
    "remote_numbers": "Cijfertoetsen",
    "remote_apps": "Apps en kleurtoetsen",
    "remote_more": "Andere toetsen",
    "harmony_owner": "Harmony-bediening",
    "harmony_scope": "Harmony reserveert de toegewezen apparaten zolang de hub actief of niet geverifieerd is. Stop de hub voor overlappende Premium-activiteiten.",
    "harmony_activity": "Harmony-activiteit",
    "harmony_confirmed": "Harmony bevestigt de activiteit. De afzonderlijke fysieke apparaten zijn niet onafhankelijk geverifieerd.",
    "harmony_unavailable": "Harmony-activiteit niet beschikbaar",
    "multimedia": "Multimedia",
    "overview": "Overzicht",
    "rooms": "Ruimtes",
    "activities": "Activiteiten",
    "insights": "Inzicht",
    "devices": "Apparaten",
    "diagnostics": "Diagnostiek",
    "overview_title": "Multimediaoverzicht",
    "hero_overview": "Al je multimedia-ruimtes en activiteiten in één overzicht.",
    "hero_rooms": "Kies een ruimte voor de activiteit, beschikbaarheid en bediening.",
    "hero_activities": "Beheer activiteiten, apparaten en bronroutes per ruimte.",
    "hero_devices": "Bekijk de geselecteerde apparaten, beschikbaarheid en ruimtes.",
    "hero_diagnostics": "Bekijk terugmelding, verbindingsproblemen en herstel.",
    "hero_art_multimedia": "Lichte moderne woonkamer met thuisbioscoop",
    "hero_art_activities": "Illustratie van scherm, receiver en mediabronnen",
    "hero_art_insights": "Illustratie van audiovisuele diagnose en verbindingen",
    "room": "RUIMTE",
    "activity": "ACTIVITEIT",
    "settings": "Instellingen",
    "discovery": "Ontdekken",
    "settings_profiles": "Profielen",
    "settings_floor_rooms": "Verdiepingen & ruimtes",
    "whole_home_setup": "Hele woning instellen",
    "whole_home_draft": "Stel verdiepingen, ruimtes, apparaten en activiteiten in één sessie in en sla één keer op.",
    "whole_home_unsaved": "Nog niet opgeslagen",
    "whole_home_ha_floor": "Verdiepingen en zones worden beheerd door Home Assistant. Kies de echte HA-zone per ruimte; apparaatkeuzes komen uitsluitend uit Foundation.",
    "whole_home_summary": "Huidige wijzigingen",
    "whole_home_review": "Alles controleren en opslaan",
    "whole_home_advanced": "Geavanceerde verbindingen",
    "whole_home_back": "Terug naar woninginstellingen",
    "copy_yaml": "YAML kopiëren",
    "paste_yaml": "YAML plakken",
    "copy_issues": "Problemen kopiëren",
    "copy_issues_manual": "Probleemdetails handmatig kopiëren",
    "copy_diagnostics": "Diagnostiek kopiëren",
    "clipboard_empty_copy": "Niets om te kopiëren.",
    "clipboard_copied": "Gekopieerd.",
    "clipboard_unavailable": "Klembord niet beschikbaar. Selecteer en kopieer de tekst handmatig.",
    "clipboard_empty": "Het klembord is leeg.",
    "clipboard_pasted": "Geplakt. Wijzigingen zijn niet opgeslagen.",
    "clipboard_manual_paste": "Plak rechtstreeks in het tekstveld.",
    "whole_home_leave_warning": "De configuratie is nog niet opgeslagen. Gebruik Alles controleren en opslaan of Annuleren voordat je weggaat.",
    "whole_home_leave_title": "Niet-opgeslagen wijzigingen",
    "whole_home_keep_editing": "Verder bewerken",
    "whole_home_discard_open": "Weggooien en openen",
    "whole_home_review_save": "Opslaan",
    "whole_home_busy": "De configuratie wordt verwerkt door Home Assistant.",
    "power_not_approved": "Apparaat niet goedgekeurd in Foundation",
    "power_not_supported": "Geen ondersteunde native aan/uit-opdracht",
    "choose_devices": "Apparaten kiezen",
    "tune_actions": "Acties en volgorde",
    "startup_position": "Opstartvolgorde",
    "move_step_up": "Actie vroeger uitvoeren",
    "move_step_down": "Actie later uitvoeren",
    "floor_missing_help": "Voor deze ruimte is geen Home Assistant-verdieping bekend. Controleer de HA-ruimte en verdieping; Multimedia verzint geen locatie.",
    "settings_later": "Later",
    "settings_yaml": "YAML",
    "settings_edit_all_yaml": "Edit YAML",
    "settings_expected": "Doel",
    "settings_no_steps": "Nog geen scriptstappen",
    "settings_default_delay": "Standaardwachttijd",
    "settings_edit_steps": "Stappen bewerken",
    "settings_edit_step": "Bewerken",
    "settings_add_step": "Actie toevoegen",
    "settings_remove_activity": "Activiteit verwijderen",
    "settings_remove_room": "Ruimte verwijderen",
    "settings_activity_shortcuts": "Activiteitsknoppen",
    "activity_button_home": "Home",
    "activity_button_guide": "TV-gids",
    "activity_button_channel_up": "Kanaal +",
    "activity_button_channel_down": "Kanaal −",
    "activity_button_volume_up": "Volume +",
    "activity_button_volume_down": "Volume −",
    "activity_button_mute": "Dempen",
    "activity_button_ok": "OK",
    "activity_button_back": "Terug",
    "activity_button_info": "Info",
    "favorite": "Favoriet",
    "settings_wait_timeout": "timeout",
    "script_action_remote_key": "Afstandsbediening",
    "script_action_source": "Bron",
    "script_action_sound_mode": "Geluidsmodus",
    "script_action_volume": "Volume",
    "wh_msg_existing_device": "Kies het bestaande Home Assistant-apparaat.",
    "wh_msg_native_room": "Kies de ruimte in Home Assistant.",
    "wh_msg_exact_discovered": "Koppel het exacte gedetecteerde apparaat.",
    "wh_msg_verified_input": "Kies een geverifieerde native ingang voor deze activiteit.",
    "wh_msg_selected_object": "Alleen het geselecteerde object kan worden gewijzigd.",
    "wh_msg_unknown_room": "Onbekende ruimte",
    "wh_msg_delay": "Vertraging moet 0–30000 ms zijn",
    "wh_msg_configured_room": "Kies een geconfigureerde ruimte",
    "wh_msg_unknown_discovered": "Onbekend gedetecteerd apparaat",
    "wh_msg_room_device": "Kies een bestaand apparaat in de ruimte",
    "wh_msg_default_delay": "Standaardvertraging moet 0–30000 ms zijn",
    "wh_msg_area_length": "De naam van de deelruimte moet 1–80 tekens bevatten",
    "wh_msg_area_unregistered": "Deze zone is niet geregistreerd in Home Assistant",
    "wh_msg_defined_area": "Kies een bestaande deelruimte",
    "wh_msg_compatible": "Kies een exact passend native apparaat",
    "wh_msg_already_assigned": "Dit apparaat is al aan de ruimte toegewezen",
    "wh_msg_existing_physical": "Dit apparaat heeft al een fysieke identiteit; controleer de gedeelde toewijzing",
    "wh_msg_foundation_not_selected": "Dit exacte native apparaat is niet geselecteerd in Foundation",
    "wh_msg_power_behaviour": "Onbekend aan-uitgedrag",
    "wh_msg_wake_mode": "Onbekende Wake-on-LAN-modus",
    "wh_msg_wake_authority": "Wake-on-LAN vereist een geautoriseerd native media-apparaat",
    "wh_msg_harmony_power": "De Harmony Hub kan alleen via native activiteitsbediening worden in- of uitgeschakeld",
    "wh_msg_no_verified_mac": "Geen geverifieerd native MAC-adres beschikbaar voor deze exacte bron. Controleer het apparaatregister van Home Assistant en de huidige Foundation-koppeling.",
    "wh_msg_choose_mac": "Kies een exact geverifieerd native MAC-adres voordat je Wake-on-LAN inschakelt",
    "wh_msg_mac_match": "Het MAC-adres moet overeenkomen met het huidige native HA-apparaatregister voor deze exacte bron",
    "wh_msg_ipv4": "Voer een geldig IPv4-doeladres in of laat leeg voor de standaardbroadcast",
    "wh_msg_enable_wake": "Schakel eerst Wake-on-LAN in",
    "wh_msg_udp_port": "De UDP-poort moet tussen 1 en 65535 liggen",
    "wh_msg_one_device": "Minstens één apparaat moet geselecteerd blijven",
    "wh_msg_volume": "Volume moet tussen 0 en 1 liggen",
    "wh_msg_timeout": "Time-out moet 1–300 s zijn",
    "wh_msg_unsupported_input": "Niet-ondersteunde invoer",
    "wh_msg_outside_scope": "Dit probleem valt buiten het geselecteerde object. Open de bijbehorende instellingen.",
    "wh_msg_unrenderable": "De geïmporteerde configuratie kan niet worden weergegeven. Corrigeer eerst de YAML-syntaxis of -structuur.",
    "wh_msg_raw_pending": "Valideer of verwerp de geavanceerde YAML-wijzigingen voordat je de grafische configuratie wijzigt.",
    "wh_msg_invalid_config": "Ongeldige geavanceerde configuratie",
    "wh_msg_invalid_json": "De geavanceerde configuratie moet geldige JSON zijn",
    "wh_msg_no_suggestions": "Geen veilige native ruimtevoorstellen beschikbaar",
    "wh_msg_setup_preserved": "Bestaande configuratie behouden; controleer de vermelde bronuitzonderingen",
    "wh_msg_exact_room": "Kies de exacte ruimte voordat je de brontoegang controleert",
    "wh_msg_exact_device": "Kies eerst het exacte gedetecteerde apparaat",
    "wh_msg_ambiguous_binding": "Dubbelzinnige of ontbrekende ruimtekoppeling. Controleer de native bron en ruimtetoewijzingen.",
    "wh_msg_no_reviewable": "Geen exacte huidige native koppeling kan veilig worden beoordeeld. Controleer het apparaat en de provider in Detectie.",
    "wh_msg_room_first": "Kies eerst een ruimte",
    "wh_msg_not_assigned": "Dit apparaat is niet aan deze ruimte toegewezen",
    "wh_msg_device_used": "Dit apparaat wordt gebruikt in een activiteit. Verwijder of wijzig eerst de activiteit",
    "wh_msg_unknown_selected": "Onbekend geselecteerd apparaat",
    "wh_msg_none_unassigned": "Geen apparaten losgekoppeld: ",
    "wh_msg_room_assignment": "Kies een ruimte voor de toewijzing",
    "wh_msg_unknown_selected_logical": "Onbekend geselecteerd logisch apparaat",
    "wh_msg_none_assigned": "Geen apparaten toegewezen: ",
    "wh_msg_create_room_first": "Maak een ruimte aan voordat je een bron toewijst",
    "wh_msg_unknown_logical": "Onbekend logisch apparaat",
    "wh_msg_identity_changed": "De bronidentiteit in Foundation is gewijzigd; open de configuratie opnieuw",
    "wh_msg_room_name": "Voer een geldige ruimtenaam in",
    "wh_msg_room_exists": "Deze ruimte bestaat al",
    "wh_msg_registered_area": "Kies een geregistreerde HA-zone",
    "wh_msg_area_name": "Voer een geldige naam voor de deelruimte in",
    "wh_msg_area_exists": "Deze deelruimte bestaat al",
    "wh_msg_unknown_area": "Onbekende deelruimte",
    "wh_msg_unassign_area": "Verwijder eerst de toewijzing van apparaten en activiteiten aan deze deelruimte",
    "wh_msg_select_room": "Selecteer eerst een ruimte",
    "wh_msg_supported_source": "Kies een door Foundation ondersteunde bron",
    "wh_msg_conflicting_candidates": "Conflicterende Foundation-kandidaten voor deze native entiteit. Controleer de bron in Foundation voordat je koppelt.",
    "wh_msg_native_assigned": "Dit native apparaat is al aan de ruimte toegewezen",
    "wh_msg_speech_source": "Kies de bestaande bron met spraakondersteuning voor dit gedeelde apparaat",
    "wh_msg_used_activity": "Het apparaat wordt gebruikt in een activiteit. Verwijder het eerst uit die activiteit.",
    "wh_msg_activity_name": "Voer een activiteitsnaam in",
    "wh_msg_activity_exists": "Deze activiteit bestaat al",
    "wh_msg_video_screen": "Videoactiviteiten vereisen een native scherm in deze ruimte",
    "wh_msg_tv_receiver": "Selecteer een geconfigureerde tv of receiver voor deze activiteit",
    "wh_msg_player_console": "Kies één native speler of consolebron uit deze ruimte",
    "wh_msg_offered_input": "Kies een ingang die de geselecteerde native tv of receiver werkelijk aanbiedt",
    "wh_msg_music_play": "Kies een native mediaspeler die daadwerkelijk muziek kan afspelen",
    "wh_msg_activity_device": "Kies een native apparaat voor de activiteit",
    "wh_msg_activity_devices": "Kies eerst de apparaten voor de activiteit",
    "wh_msg_not_linked": "De geselecteerde apparaten waren niet aan deze ruimte toegewezen",
    "wh_msg_all_linked": "Alle geselecteerde apparaten zijn al aan deze ruimte toegewezen",
    "related_native_roles": "Gekoppelde native rollen",
    "wh_ambiguous_binding": "Meerdere opgeslagen rollen komen overeen met dit native apparaat. Controleer de kamertoewijzingen voordat je ze wijzigt.",
    "script_action_mute": "Dempen / Dempen opheffen",
    "script_action_play": "Afspelen",
    "script_action_pause": "Pauzeren",
    "script_action_delay": "Wachten",
    "script_action_wait_until": "Wachten tot",
    "settings_add_stop_step": "Stopcommando toevoegen",
    "settings_automatic_start": "Automatisch opstarten",
    "settings_ensure_ready": "Inschakelen / gereed controleren",
    "settings_cec_wake": "HDMI-CEC inschakeling, gereedheid verifiëren",
    "settings_automatic_stop": "Automatisch uitschakelen wanneer geen andere activiteit dit apparaat gebruikt",
    "settings_stop_actions": "Stopcommando's",
    "settings_delay_inherited": "Standaard",
    "settings_delay_override": "Afwijking",
    "insights_explainer": "Bekijk welke ruimte aandacht nodig heeft en wat je veilig kunt doen.",
    "insights_attention": "Aandacht vereist",
    "insights_unavailable": "Een apparaat is niet beschikbaar of niet goedgekeurd.",
    "insights_devices_not_approved": "apparaten vereisen Foundation-goedkeuring",
    "insights_devices_offline": "native apparaten zijn offline",
    "insights_review_device": "Native apparaat nakijken",
    "insights_review_route": "Activiteitsroute nakijken",
    "insights_native_offline_help": "De native integratie is onbereikbaar. Controleer het juiste apparaat en de Home Assistant-status; verander niet zomaar de Foundation-koppeling.",
    "insights_route_help": "De gemelde bron verschilt van de gewenste activiteitsroute. Controleer de exacte ingang; Multimedia verzint geen HDMI-route.",
    "insights_target_mismatch": "De gemeten toestand wijkt af van de gewenste toestand.",
    "insights_no_issue": "Multimedia meldt geen probleem.",
    "insights_open_room": "Open ruimte",
    "insights_details": "Details en diagnose",
    "settings_save": "Opslaan",
    "settings_rooms_hint": "Kamers en toegewezen toestellen",
    "settings_devices_hint": "Beheer elk toestel één keer, ook zonder kamer",
    "settings_activities_hint": "TV, muziek, games en andere activiteiten",
    "settings_discovery_hint": "Zoek ondersteunde toestellen, voeg ze toe of wijs ze toe aan een kamer. Sla daarna op.",
    "settings_open_discovery": "Toestellen ontdekken",
    "settings_admin_help": "Vraag je Home Assistant-beheerder om toestellen te configureren.",
    "settings_correct_draft": "Niet opgeslagen. Los het probleem hieronder op en probeer opnieuw.",
    "settings_unsaved": "Niet-opgeslagen wijzigingen",
    "settings_native_details": "Details van toestellen en ingangen",
    "settings_apply_draft": "Wijziging toepassen",
    "settings_cancel_draft": "Alle wijzigingen annuleren",
    "settings_empty": "Nog geen instellingen",
    "settings_unassigned": "Zonder verdieping",
    "remote_buttons": "Knoppen",
    "remote_minimal": "Minimaal",
    "remote_enter": "Enter",
    "remote_text": "Tekst",
    "remote_text_unavailable": "Tekstinvoer wordt niet ondersteund door dit native apparaat.",
    "remote_text_placeholder": "Tekst voor het actieve invoerveld",
    "remote_text_send": "Verstuur tekst",
    "remote_not_supported": "Dit apparaat biedt deze remote-knoppen niet aan.",
    "hero_settings": "Configureer ruimtes, apparaten en activiteitenscripts.",
    "hero_insights": "Bekijk wat werkte, wat misliep en wat veilig hersteld kan worden.",
    "manage": "Ruimtes en activiteiten beheren",
    "context": "Context",
    "events": "Gebeurtenissen",
    "notifications": "Meldingen",
    "planning": "Planning",
    "refresh": "Vernieuwen",
    "collapse": "Inklappen",
    "shared_unavailable": "Gedeelde kaart niet beschikbaar",
    "loading": "Laden…",
    "overdue": "Te laat",
    "deadline": "Deadline",
    "no_upcoming": "Geen geplande activiteit",
    "plan_unknown": "Planningstatus niet beschikbaar",
    "backend_unavailable": "Backend niet beschikbaar",
    "not_published": "Niet gepubliceerd",
    "not_ready": "Multimediabackend niet gereed",
    "setup_help": "Voltooi de apparaatselectie in Foundation, configureer je ruimte in Multimedia en vernieuw het dashboard.",
    "configured_rooms": "Zichtbare ruimtes",
    "active": "Actief",
    "activity_state": "Activiteitsstatus",
    "playback": "Afspelen",
    "playing_readback": "Bevestigde afspeelstatus",
    "attention": "Aandacht",
    "review_rooms": "Ruimtes die aandacht vragen",
    "partial_rooms": "Sommige ruimtestatussen zijn niet beschikbaar of dubbelzinnig.",
    "rooms_activities": "Ruimtes en activiteiten",
    "floor_navigation": "Ruimtes filteren op verdieping",
    "all_floors": "Alle verdiepingen",
    "compact_room_help": "Kies een verdieping en open alleen de ruimte die je nodig hebt. De status blijft zichtbaar.",
    "no_floor_rooms": "Geen ruimtes op deze verdieping",
    "choose_other_floor": "Kies een andere verdieping of alle verdiepingen.",
    "error_detail": "Technische foutdetails",
    "device_unavailable": "Apparaat niet beschikbaar",
    "setup_rooms": "Ruimte, apparaten en activiteiten",
    "setup_help_short": "Bekijk de huidige verbindingen en routes. Wijzig ze via de bestaande Multimedia-configuratie.",
    "setup_devices": "Gekoppelde apparaten",
    "setup_activity": "Activiteit configureren",
    "setup_manage": "Configuratie beheren",
    "setup_room_details": "Ruimte en bediening",
    "active_first": "Actieve ruimtes eerst. Wissel van activiteit zonder afzonderlijke HDMI-apparaten te kiezen.",
    "all_rooms": "Alle ruimtes",
    "no_rooms": "Geen ruimtes geconfigureerd",
    "create_room": "Maak een Multimedia-ruimte na de apparaatselectie in Foundation.",
    "no_activity": "Geen activiteit",
    "no_activities": "Geen activiteiten geconfigureerd",
    "stop_activity": "Stop activiteit",
    "recover": "Fix It / Herstellen",
    "cec_device": "HDMI-CEC ingeschakeld (apparaat)",
    "cec_activity": "Geverifieerde HDMI-CEC-verbinding",
    "cec_skips": "Automatisch via HDMI-CEC",
    "target_state": "Doelstatus tegenover native terugmelding",
    "target_expected": "Verwacht",
    "target_actual": "Waargenomen",
    "target_attention": "Correctie nodig",
    "target_observed": "In HA waargenomen (geen fysiek bewijs)",
    "setup_cec_devices": "Apparaat inschakelvertraging / HDMI-CEC",
    "setup_tv_wake": "TV Wake-on-LAN",
    "setup_harmony_owner": "Harmony / Premium-bediening",
    "setup_speech_endpoint": "Luidsprekermeldingen",
    "setup_cec_activity": "HDMI-CEC-activiteit configureren",
    "details": "Details",
    "room_control": "Ruimtebediening",
    "room_ownership": "Ruimtes worden in Multimedia geconfigureerd; de bronapparaten blijven eigendom van hun HA-integraties.",
    "configure_room": "Configureer een ruimte in de Multimedia-integratie.",
    "now_playing": "Speelt nu",
    "media_ready": "Klaar om af te spelen",
    "media_needs_configuration": "Configuratie vereist",
    "media_no_source_metadata": "Deze bron publiceert geen mediagegevens",
    "media_route_unconfirmed": "Afspelen waargenomen — route naar deze ruimte niet bevestigd",
    "media_artwork": "Media-afbeelding",
    "artist_unknown": "Artiest niet beschikbaar",
    "no_playback": "Geen bevestigde weergave",
    "playback_help": "Weergave verschijnt alleen als een gekoppelde bron daadwerkelijk afspeelt.",
    "volume_unknown": "Volume niet beschikbaar",
    "on": "Aan",
    "off": "Uit",
    "volume_down": "Volume −",
    "volume_up": "Volume +",
    "play": "Afspelen",
    "pause": "Pauze",
    "stop": "Stop",
    "previous": "Vorige",
    "next": "Volgende",
    "input": "Ingang",
    "sound_mode": "Geluidsmodus",
    "volume": "Volume",
    "mute": "Dempen",
    "unmute": "Geluid aan",
    "add_player": "Speler toevoegen",
    "leave_group": "Groep verlaten",
    "unavailable": "Niet beschikbaar",
    "select": "Kies",
    "remote_keys": "Afstandsbediening",
    "shared_source": "Gedeelde bron",
    "native_area": "Geregistreerde HA-ruimte",
    "used_in": "Gebruikt in",
    "grouped": "Gegroepeerd",
    "players": "spelers",
    "device_controls": "Apparaatbediening",
    "connected_devices": "Gekoppelde apparaten",
    "connected": "Verbonden",
    "native_device": "Mediabediening openen",
    "routes": "Ingangsroutes",
    "no_routes": "Geen expliciete routes",
    "route_help": "Selecteer de beschikbare fysieke ingangen in de Multimedia-configuratie.",
    "activities_help": "Alleen geconfigureerde activiteiten met goedgekeurde bronroutes zijn bedienbaar.",
    "no_active_activity": "Geen actieve activiteit",
    "devices_roles": "Apparaten en rollen",
    "device_help": "Geselecteerd in Foundation en toegewezen aan ruimtes en activiteiten in Multimedia.",
    "device": "Apparaat",
    "role_room": "Rol / ruimte",
    "native_state": "Native status",
    "approved": "Goedgekeurd",
    "review": "Controleren",
    "no_devices": "Geen apparaten",
    "no_bound": "Geen apparaten gekoppeld in Multimedia.",
    "runtime_diagnostics": "Runtime-diagnostiek",
    "diag_help": "Uitvoeringsstatus, terugmelding en Foundation-koppelingen vanuit de backend.",
    "phase": "Uitvoeringsfase",
    "approvals": "Foundation-brongoedkeuringen",
    "valid": "Geldig",
    "confirmed_playback": "Bevestigde weergave",
    "not_confirmed": "Niet bevestigd",
    "technical": "Technische bronidentiteiten",
    "playing": "Speelt",
    "idle": "Inactief",
    "unknown": "Onbekend",
    "starting": "Starten",
    "stopping": "Stoppen",
    "ready": "Gereed",
    "recovery": "Herstel nodig",
    "error": "Fout",
    "action_unavailable": "Actie niet beschikbaar. Controleer de geselecteerde apparaten en functies.",
    "waiting": "Wachten op het resultaat van deze opdracht…",
    "confirmed": "De backend heeft deze opdracht bevestigd.",
    "submitted": "Opdracht verstuurd. Het fysieke resultaat is niet bevestigd.",
    "failed": "Opdracht beëindigd met onbevestigde apparaten.",
    "cancelled": "Opdracht onderbroken door een nieuw verzoek.",
    "result_unknown": "Geen passend opdrachtresultaat ontvangen. Controleer de apparaatstatus.",
    "wh_manage_areas": "Maak, wijzig of verwijder verdiepingen en Areas in Home Assistant",
    "wh_enable_controls": "Native Premium-bediening inschakelen na controle en opslaan",
    "wh_auto_wol": "Automatisch · gebruik ingestelde WoL bij inschakelen",
    "wh_global_delay": "Standaardvertraging tussen activiteitsstappen (ms)",
    "wh_review_one_link": "Controleer deze apparaatkoppeling (test van één apparaat)",
    "wh_native_no_wol": "Gebruik native HA-inschakeling (geen WoL-override)",
    "wh_choose_actual": "Kies het echte apparaat voor deze rol",
    "wh_wol_lan": "Wake-on-LAN · MAC + optioneel LAN IPv4",
    "wh_native_identity": "Native identiteit en gekoppelde entiteiten",
    "wh_subdivisions": "Kamerzones (optionele onderverdeling)",
    "wh_step_actions": "Acties en volgorde",
    "wh_open_native": "Open native Home Assistant-speler",
    "wh_wol_optional": "Wake-on-LAN · optioneel per apparaat",
    "wh_actual_input": "Kies echte bron / HDMI-ingang",
    "wh_cec_enabled": "HDMI-CEC ingeschakeld voor dit apparaat",
    "wh_dell_registrations": "Lokale Dell-schermregistraties",
    "wh_open_settings": "Open Kamers en apparaten in Instellingen",
    "wh_compatible_native": "Kies compatibel native apparaat",
    "wh_discovery_heading": "Apparaten ontdekken en toewijzen",
    "wh_mac_verified": "MAC-adres (native geverifieerd)",
    "wh_choose_input": "Kies geverifieerde native ingang",
    "wh_categories": "Multimedia-objectcategorieën",
    "wh_unassign_selected": "Verwijder geselecteerde kamerkoppelingen",
    "wh_foundation_source": "Door Foundation ondersteunde bron",
    "wh_ipv4_optional": "Bestemming IPv4 (optioneel)",
    "wh_native_home_area": "Kamer in Home Assistant",
    "wh_choose_discovered_source": "Kies een ontdekte bron",
    "wh_activity_method": "Activiteit instellen",
    "wh_create_activity": "Geconfigureerde activiteit aanmaken",
    "wh_advanced_activity": "Geavanceerde activiteitsinstellingen",
    "wh_select_discovered": "Kies een ontdekt apparaat",
    "wh_review_permission": "Controleer bedieningsrechten",
    "wh_assigned_room": "Toegewezen aan geselecteerde kamer",
    "wh_step_devices": "Betrokken apparaten",
    "wh_edit_cast_order": "Apparaten en opstartvolgorde aanpassen",
    "wh_native_wake": "Native / ingestelde wake",
    "wh_wait_state": "Wacht op actuele HA-status",
    "wh_temporarily_unavailable": "Tijdelijk niet beschikbaar",
    "wh_assign_selected": "Wijs geselecteerde apparaten toe",
    "wh_verified_mac": "Gebruik geverifieerd native MAC-adres",
    "wh_choose_mac": "Kies exact native MAC-adres",
    "wh_unassign_room": "Koppeling met deze kamer verwijderen",
    "wh_assign_supported": "Ondersteund apparaat toewijzen",
    "wh_route_target": "TV / receiver voor route",
    "wh_passive": "Passief · alleen observeren",
    "wh_ha_floor_area": "Native HA Floor / Area",
    "wh_advanced_room": "Geavanceerde kamerinstellingen",
    "wh_cec_policy": "HDMI-CEC apparaatbeleid",
    "wh_native_device_identity": "Native apparaatidentiteit",
    "wh_passive_observe": "Passief (alleen observeren)",
    "wh_stop_actions": "Stop / alles uit-acties",
    "wh_cec_relationships": "HDMI-CEC-relaties",
    "wh_action_editor": "Gedetailleerde actie-editor",
    "wh_no_displays": "Geen geregistreerde schermen",
    "wh_receiver_zone": "Receiver / audiozone",
    "wh_announcements": "Luidsprekeraankondigingen",
    "wh_verified_input": "Geverifieerde native ingang",
    "wh_remote_mapping": "Remote-toetstoewijzing",
    "wh_link_room": "Multimedia-kamer koppelen",
    "wh_wake_settings": "Wake-instellingen",
    "wh_foundation_candidate": "Foundation-kandidaat",
    "wh_room_area_optional": "Kamerzone (optioneel)",
    "wh_enable_ux": "Multimedia UX inschakelen",
    "wh_shared_rooms": "Gedeeld tussen kamers",
    "wh_after_power": "Na inschakelen (ms)",
    "wh_shortcuts": "Snelkoppelingen",
    "wh_floor_missing": "Verdieping niet gepubliceerd",
    "wh_discovered": "Ontdekte apparaten",
    "wh_destination": "Kies bestemming",
    "wh_choose_activity": "Kies een activiteit",
    "wh_discovered_device": "Ontdekt apparaat",
    "wh_room_configure": "Te configureren kamer",
    "wh_override_delay": "Afwijkende vertraging ms",
    "wh_approved": "Bediening goedgekeurd",
    "wh_all_types": "Alle apparaattypes",
    "wh_zone": "Zone binnen kamer",
    "wh_ipv4": "Bestemming IPv4",
    "wh_add_start": "Startactie toevoegen",
    "wh_clear_selection": "Selectie wissen",
    "wh_native_power": "Native inschakelen",
    "wh_select_device": "Kies een apparaat",
    "wh_power_behaviour": "Inschakelgedrag",
    "wh_power_method": "Inschakelmethode",
    "wh_add_stop": "Stopactie toevoegen",
    "wh_choose_source": "Kies een bron",
    "wh_assigned_rooms": "Toegewezen kamers",
    "wh_assign_room": "Toewijzen aan kamer",
    "wh_inspect_source": "Inspecteer bron",
    "wh_home_structure": "Woningstructuur",
    "wh_native_ha_area": "Kamer in Home Assistant",
    "wh_no_native_area": "Geen native Area",
    "wh_rename_display": "Scherm hernoemen",
    "wh_remove_display": "Scherm verwijderen",
    "wh_all_supported": "Alle ondersteunde",
    "wh_choose_room": "Kies een kamer",
    "wh_new_room_area": "Nieuwe kamerzone",
    "wh_add_room_area": "Kamerzone toevoegen",
    "wh_assign_device": "Apparaat toewijzen",
    "wh_remove_device": "Apparaat verwijderen",
    "wh_start_actions": "Startacties",
    "wh_remove_action": "Actie verwijderen",
    "wh_activity_name": "Activiteitsnaam",
    "wh_not_assigned": "Niet toegewezen",
    "wh_needs_review": "Controle nodig",
    "wh_display_name": "Weergavenaam",
    "wh_tv_display": "TV / scherm",
    "wh_remote_hub": "Remote / hub",
    "wh_watch_source": "Bron bekijken",
    "wh_listen_music": "Muziek luisteren",
    "wh_add_display": "Scherm toevoegen",
    "wh_add_device_native": "Toestel toevoegen",
    "wh_device_catalog_empty": "Nog geen geconfigureerde toestellen. Voeg een toestel of LAN-scherm toe; koppel later een ruimte.",
    "wh_room_device_details": "Ruimtekoppeling",
    "wh_wol_testing": "Opgeslagen Wake-on-LAN testen…",
    "wh_wol_awaiting": "Wachten op native testresultaat",
    "wh_wol_result_not_tested": "Nog geen testresultaat",
    "wh_wol_result_submitted": "Verzonden; wake niet bevestigd",
    "wh_wol_result_native_observed": "Native wake waargenomen; geen onafhankelijk fysiek bewijs",
    "wh_wol_result_native_already_ready": "Native apparaat was al gereed vóór de test",
    "wh_wol_test_unavailable": "Native test niet beschikbaar; controleer de opgeslagen ruimtetoewijzing, power mode en autorisatie.",
    "wh_test_saved_wol": "Opgeslagen Wake-on-LAN testen",
    "wh_save_wol_first": "Sla de wijzigingen op en open dit apparaat opnieuw om de opgeslagen instellingen te testen.",
    "wh_clear_wol": "Wake-on-LAN-override verwijderen",
    "wh_expert_yaml": "Expert YAML",
    "wh_configured": "Geconfigureerd",
    "wh_unassigned": "Niet toegewezen",
    "wh_classified": "Geclassificeerd",
    "wh_native_mac": "Native MAC-adres",
    "wh_volume_scale": "Volume 0–1",
    "wh_native_key": "Native toets",
    "wh_whole_room": "Hele kamer",
    "wh_watch_hdmi": "HDMI kijken",
    "wh_available": "Beschikbaar",
    "wh_room_name": "Kamernaam",
    "wh_area_name": "Zonenaam",
    "wh_timeout": "Time-out s",
    "wh_play_game": "Gamen",
    "wh_work_on_pc": "Werken op pc / SIM Racing",
    "wh_optional_display": "Scherm (optioneel)",
    "wh_no_display": "Geen scherm",
    "wh_port": "UDP-poort",
    "wh_delay": "Vertraging ms",
    "wh_watch_tv": "TV kijken",
    "wh_no_room": "Geen kamer",
    "wh_search": "Zoeken",
    "wh_status": "Status",
    "wh_action": "Actie",
    "wh_assign": "Toewijzen",
    "wh_remove": "Verwijderen",
    "wh_power": "Voeding",
    "wh_type": "Type",
    "wh_pick": "Kies",
    "wh_role": "Rol",
    "wh_name": "Naam",
    "wh_room": "Kamer",
    "wh_unreadable": "De opgeslagen Multimedia-configuratie kan niet worden gelezen.",
    "wh_review_links": "Controleer exacte native koppelingen zonder kamers te vervangen of apparaten te starten.",
    "wh_no_proposals": "Geen eenduidige automatische kamervoorstellen. Bestaande kamers blijven behouden. Maak of wijzig een kamer in Instellingen met een echte Home Assistant Area. Native bronnen blijven beschikbaar.",
    "wh_one_device": "Eén logisch apparaat per werkelijk endpoint. Native remotes en gerelateerde entiteiten blijven gekoppeld. Filters verwijderen geen apparaten.",
    "wh_no_candidates": "Nog geen ondersteunde kandidaten gepubliceerd, of geen apparaten komen overeen met de filters. Pas de filters aan of controleer Foundation-discovery.",
    "wh_display_multiple": "Dit scherm is gekoppeld aan meerdere kamers. Controleer de fysieke locatie en verwijder alleen een onjuiste kamerkoppeling. Niets wordt automatisch opnieuw toegewezen.",
    "wh_assign_to_configure": "Wijs dit apparaat toe aan de geselecteerde kamer om bediening te configureren. Discovery activeert nooit fysieke opdrachten.",
    "wh_pick_detail": "Kies een apparaat in de tabel om native bronnen, rol, voeding en CEC te configureren.",
    "wh_no_rooms": "Nog geen kamers geconfigureerd",
    "wh_ha_locations": "HA beheert deze locaties. Open Multimedia Instellingen opnieuw na wijzigingen in HA.",
    "wh_subdivision_help": "Groepeer AV-opstellingen binnen één kamer. Kamerzones maken geen native HA Areas of controllers aan.",
    "wh_single_save": "Bronkoppeling en bedieningskeuze worden samen gecontroleerd en opgeslagen in Multimedia. Geen aparte Foundation-wizard.",
    "wh_exact_permissions": "Alleen toegestaan voor deze exact geregistreerde Foundation/native identiteit. HA-rechten en capabilities worden vóór iedere opdracht opnieuw gecontroleerd.",
    "wh_preserve_role": "Kamerrol en activiteitsverwijzingen blijven behouden. Een vervangend apparaat vereist nieuwe bedieningsgoedkeuring. Geen apparaat wordt gestart.",
    "wh_no_compatible": "Geen compatibel native apparaat gevonden. Controleer de Home Assistant-integratie en vernieuw discovery.",
    "wh_link_missing": "Apparaatkoppeling ontbreekt. Kies hierboven een bestaand native apparaat.",
    "wh_link_review": "Controleer de opgeslagen koppeling. Kies de actuele native kandidaat.",
    "wh_approval_pending": "Apparaat gekoppeld; bedieningsgoedkeuring vereist.",
    "wh_linked_offline": "Apparaat gekoppeld maar niet beschikbaar. Behoud de identiteit en controleer indien nodig de native verbinding.",
    "wh_passive_wol": "Passieve modus schakelt direct inschakelen uit. Kies native inschakelgedrag om WoL te gebruiken.",
    "wh_separate_cec_wol": "HDMI-CEC en Wake-on-LAN zijn aparte opties. Gedeelde fysieke apparaten behouden één voedings- en CEC-beleid.",
    "wh_input_help": "Alleen de echte native ingangslijst is selecteerbaar. HDMI/CEC-bekabeling wordt nooit gegokt.",
    "wh_dell_help": "Wijzigingen blijven in dit concept tot opslaan. Native discovery volgt registratie.",
    "wh_found": "Gevonden",
    "wh_supported_devices": "ondersteunde apparaten",
    "wh_unassigned_draft": "niet toegewezen in dit concept",
    "wh_selected": "geselecteerd",
    "wh_review_setup": "Controleer voorgestelde woningconfiguratie",
    "wh_saved_link": "opgeslagen apparaatkoppeling",
    "wh_saved_links": "opgeslagen apparaatkoppelingen",
    "wh_routes_review": "routes of locaties vereisen controle",
    "wh_pending_approval": "bedieningsgoedkeuring vereist",
    "wh_no_longer_selected": "niet meer geselecteerd in Foundation",
    "wh_native_control": "Native bediening",
    "wh_floor": "Verdieping",
    "wh_unknown_device": "Onbekend apparaat",
    "wh_native_device": "Native apparaat",
    "wh_exact_source": "aangevraagd voor deze exacte bron",
    "wh_not_yet_approved": "nog niet goedgekeurd in dit concept",
    "wh_candidate_missing": "huidige kandidaat niet gevonden; selecteer opnieuw bij Apparaten",
    "wh_registry_review": "controleer exacte registry-identiteit vóór opslaan",
    "wh_unknown_provider": "onbekende provider",
    "wh_area_not_assigned": "Area niet toegewezen",
    "wh_verified_macs": "Geverifieerde MAC-adressen",
    "wh_no_mac": "geen gepubliceerd door native HA",
    "wh_wol_help": "WoL wordt automatisch gebruikt bij inschakelen en starten van activiteiten als het is geconfigureerd en goedgekeurd. Test Wake-on-LAN staat op het native logische HA-apparaat. Opslaan verstuurt geen pakket; uitschakelen blijft native. Wake vereist de HA Wake-on-LAN-service en actuele readback.",
    "wh_ha_owns_locations": "Verdiepingen en Areas maken, hernoemen en verwijderen blijft in Home Assistant.",
    "wh_not_in_list": "niet in actuele native lijst",
    "wh_route_pending": "Ingang nog niet geverifieerd. Controle zodra het toestel beschikbaar is.",
    "wh_count_room": "kamer",
    "wh_count_rooms": "kamers",
    "wh_count_device": "apparaat",
    "wh_count_devices": "apparaten",
    "wh_count_activity": "activiteit",
    "wh_count_activities": "activiteiten",
    "capture_title": "Actuele instellingen overnemen",
    "capture_refresh": "Actieve apparaten vernieuwen",
    "capture_help": "Stel je apparaten eerst in met hun eigen bediening. Selecteer de apparaten waarvan je de actuele inputs en geluidsmodi wilt overnemen.",
    "capture_volume": "Actueel volume overnemen",
    "capture_mute": "Actuele dempstatus overnemen",
    "capture_create": "Activiteit aanmaken vanuit actuele toestand",
    "capture_update": "Activiteit bijwerken vanuit actuele toestand",
    "capture_review": "Controleer de voorgestelde acties vóór opslaan. Capture stuurt geen apparaatcommando’s en start geen content.",
    "config_retry_save": "Stop indien nodig alleen de betrokken activiteit en probeer daarna opnieuw op te slaan. Je concept blijft behouden."
  },
  "fr": {
    "native_browse": "Parcourir les médias dans Home Assistant",
    "remote_hold": "Appui long",
    "remote_repeat": "Répéter la touche (3×)",
    "remote_hold_hint": "Maintenir pour un appui long",
    "remote_timed_actions": "Autres actions de touche",
    "expert_selected": "Expert · objet sélectionné uniquement",
    "expert_saved": "Configuration actuellement enregistrée",
    "expert_local_text": "YAML / JSON avancé · objet sélectionné uniquement",
    "expert_global_text": "Préférences avancées et configuration complète",
    "expert_heading": "Configuration expert · YAML / JSON",
    "expert_local_help": "Modifiez uniquement les champs de cet objet. Les champs facultatifs omis sont supprimés ; les autres objets restent inchangés. Enregistrez ou modifiez visuellement pour valider dans Home Assistant.",
    "expert_global_help": "Modifiez la configuration complète en YAML ou JSON. Enregistrez pour appliquer ; la modification visuelle revient au même brouillon.",
    "expert_visual": "Modifier visuellement",
    "expert_undo": "Annuler les modifications YAML",
    "expert_validation_stale": "Dernière validation — modifications non vérifiées",
    "expert_attention": "La configuration nécessite votre attention",
    "expert_recheck": "Sélectionnez Enregistrer pour vérifier la configuration modifiée.",
    "expert_correct": "Modifications non enregistrées. Corrigez les éléments ci-dessous, puis sélectionnez à nouveau Enregistrer.",
    "expert_fix": "Corriger",
    "expert_details": "Détails techniques",
    "settings_post_power_delay": "Après mise sous tension effective",
    "failed_step": "Échec à l’étape",
    "execution_trace": "Étapes d'exécution",
    "trace_truncated": "Seules les 64 dernières étapes sont affichées",
    "trace_phase_start": "Démarrage",
    "trace_phase_steps": "Actions",
    "trace_phase_stop_steps": "Actions d'arrêt",
    "trace_phase_retire": "Extinction",
    "trace_phase_verify": "Vérification",
    "trace_result_pending": "En cours",
    "trace_result_observed": "État HA natif observé",
    "trace_result_already_ready_or_passive": "Déjà prêt ou passif ; aucune nouvelle commande",
    "trace_result_submitted_unverified": "Envoyé ; résultat physique non vérifié indépendamment",
    "trace_result_command_completed": "Commande terminée ; état cible vérifié séparément",
    "trace_result_retained_shared_owner": "Conservé : une autre pièce utilise cet appareil",
    "trace_result_retained_external_owner": "Conservé : un contrôleur externe gère cet appareil",
    "trace_result_already_off": "Déjà éteint ; aucune commande envoyée",
    "trace_result_retained_shared_cec_or_owner": "Conservé : appareil partagé ou contrôle HDMI-CEC",
    "trace_result_cec_delegated_unverified": "Délégué à HDMI-CEC ; résultat non vérifié indépendamment",
    "trace_result_skipped_unsafe_replay": "Ignoré pour éviter une répétition dangereuse",
    "trace_result_failed": "Échec",
    "trace_result_interrupted": "Interrompu",
    "trace_result_attention": "Écart de l'état cible natif",
    "trace_result_completed": "Terminé ; vérifier l'état natif",
    "reserved_by": "Réservé par",
    "activity_off": "Arrêter l’activité",
    "all_off": "Tout éteindre",
    "repair_activity": "Rétablir l’activité",
    "media_unknown": "Informations média indisponibles",
    "source_unknown": "Source inconnue",
    "playback_progress": "Progression de lecture observée",
    "seek": "Modifier la position de lecture",
    "device_basic_actions": "Commandes essentielles de l’appareil",
    "settings_button_mapping": "Attribuer les touches",
    "settings_macro_shortcuts": "Gérer les macros",
    "settings_no_mapping": "Aucune touche attribuée.",
    "settings_no_macro": "Aucune macro nommée configurée.",
    "settings_step_count": "étapes",
    "role_display": "Écran",
    "role_receiver": "Zone audio",
    "role_amplifier": "Zone audio",
    "role_player": "Lecteur multimédia",
    "role_source": "Source multimédia",
    "role_remote": "Télécommande",
    "state_paused": "En pause",
    "state_standby": "Veille",
    "state_buffering": "Mise en mémoire tampon",
    "room_attention_detail": "Vérifiez les appareils ou l’activité de cette pièce.",
    "product_specs": "Caractéristiques du produit",
    "spec_screen_inches": "Écran (pouces)",
    "spec_panel": "Dalle",
    "spec_resolution": "Résolution",
    "spec_amplified_channels": "Canaux amplifiés",
    "spec_subwoofer_outputs": "Sorties caisson de basses",
    "spec_hdmi_inputs": "Entrées HDMI",
    "spec_hdmi_outputs": "Sorties HDMI",
    "spec_touch_points": "Points tactiles",
    "available_room_controls": "Disponible dans cette pièce",
    "product_details": "Détails du produit",
    "setup_editor": "Configurer Multimedia",
    "setup_continue": "Suivant",
    "setup_cancel": "Annuler",
    "setup_saved": "Configuration Multimedia enregistrée ; attendre la mise à jour des états natifs",
    "setup_flow_failed": "Home Assistant n'a pas terminé la demande de configuration. Vérifiez la connexion et ouvrez Robotix Multimedia → Configurer dans Appareils et services.",
    "setup_missing_entry": "Aucune entrée de configuration Robotix Multimedia utilisable. Ouvrez Home Assistant → Paramètres → Appareils et services → Robotix Multimedia.",
    "setup_flow_changed": "L'étape de configuration Home Assistant a changé. Annulez et rouvrez Robotix Multimedia → Configurer pour vérifier les réglages actuels.",
    "setup_api_unavailable": "Ce client Home Assistant ne peut pas accéder à l'API de configuration native. Actualisez Home Assistant ou ouvrez Robotix Multimedia → Configurer.",
    "setup_permission_required": "Un compte administrateur Home Assistant actif est requis pour modifier les paramètres Multimedia.",
    "setup_field_unsupported": "Ce champ nécessite la configuration native Home Assistant",
    "setup_edit_activity": "Modifier rapidement",
    "setup_expert_yaml": "Expert · YAML",
    "illustrative_device_art": "Image produit illustrative",
    "product_image_details": "Voir l'image de l'appareil",
    "setup_expert_yaml_all": "Expert YAML · Tout Multimédia",
    "setup_more_actions": "Plus de réglages",
    "setup_edit_cast": "Modification complète",
    "setup_remove_activity": "Supprimer l’activité",
    "setup_add_activity": "Ajouter une activité",
    "setup_guided_activity": "Configurer une activité",
    "setup_edit_location": "Pièce / étage",
    "setup_edit_devices": "Appareils / rôles",
    "setup_remove_room": "Supprimer la pièce",
    "setup_add_room": "Ajouter une pièce",
    "diag_actual": "Retour d’état natif réel",
    "diag_device_unavailable": "Appareil natif indisponible",
    "diag_not_selected": "Sélection Foundation non valide",
    "source_repair_action": "Vérifier la liaison de l’appareil",
    "source_repair_hint": "Vérifiez l'appareil exact dans Multimedia → Paramètres → Liaison de l'appareil. Si la source native manque, consultez RHI Foundation → Configurer → Multimedia. Aucun ordre n'est envoyé.",
    "settings_device_native_settings": "Liaison de l'appareil, HDMI-CEC & Wake-on-LAN",
    "diag_devices_attention": "Appareils nécessitant une intervention",
    "recommend_recover": "Action recommandée : Rétablir l’activité",
    "recommend_review_foundation": "Action recommandée : Vérifier la sélection dans Foundation",
    "recommend_inspect_sources": "Action recommandée : Vérifier les appareils indisponibles",
    "diag_asset_id": "Équipement logique",
    "diag_source": "Source HA native",
    "diag_provider": "Intégration source",
    "diag_command_allowed": "Autorisé",
    "diag_command_blocked": "Bloqué",
    "verified_model": "Modèle vérifié par la source native",
    "last_attempt": "Dernière tentative d’activité",
    "last_control": "Dernière commande directe",
    "native_features": "Masque des fonctions HA natives",
    "native_readback_at": "Dernier retour d’état natif",
    "readback_quality": "Preuve de retour d’état natif",
    "readback_provider_optimistic": "État déclaré par l’intégration, non confirmé physiquement",
    "readback_native_ha_state": "État de la source Home Assistant",
    "readback_network_connectivity": "Connectivité réseau (pas la disponibilité du système)",
    "wh_computer": "Ordinateur",
    "wh_network_address": "Adresse réseau native",
    "wh_network_readiness": "Connectivité réseau uniquement ; la disponibilité du système d’exploitation n’est pas vérifiée.",
    "wh_computer_agent": "Source média ordinateur (facultatif)",
    "wh_windows_native": "Gestion native Windows",
    "wh_windows_help": "Configurez un point de terminaison HTTPS/JEA restreint sur ce PC. Aucun agent Windows permanent.",
    "wh_windows_computer_name": "Nom de l’ordinateur Windows",
    "wh_windows_endpoint": "Point de terminaison JEA restreint",
    "wh_windows_credential_ref": "Référence au secret HA",
    "wh_windows_ca_file": "Nom du fichier PEM de l’AC de confiance",
    "wh_windows_apps": "Identifiants d’applications (séparés par des virgules)",
    "wh_windows_secret_help": "Les identifiants restent dans secrets.yaml de Home Assistant ; ne saisissez aucun mot de passe ici.",
    "wh_pc_shutdown": "Commande d’arrêt",
    "wh_pc_restart": "Commande de redémarrage",
    "wh_pc_launch": "Commande de lancement",
    "wh_pc_session": "Capteur de session",
    "wh_pc_process": "Capteur de processus",
    "wh_pc_io_help": "Sélectionnez les commandes et capteurs configurés pour ce PC. Aucun arrêt ni lancement automatique ; la session et le processus sont distincts du réseau et du média.",
    "computer_shutdown": "Arrêter le PC",
    "computer_restart": "Redémarrer le PC",
    "computer_launch": "Lancer l’application",
    "wh_pc_application_id": "ID de l’application",
    "wh_pc_keys": "Touches clavier (facultatif)",
    "wh_pc_keys_help": "Associez des commandes de boutons natives. Une session actuellement déverrouillée est requise.",
    "wh_pc_application_help": "Saisissez un nom stable puis choisissez les deux points natifs de lancement et de processus.",
    "wh_pc_application": "Application de l’activité",
    "wh_pc_default": "Disponibilité ordinateur par défaut",
    "pc_os_readiness": "Identité Windows",
    "pc_session_readiness": "Session déverrouillée",
    "pc_application_readiness": "Application en cours",
    "pc_readiness_unconfirmed": "Non confirmé",
    "wh_no_agent": "Sans agent",
    "wh_agent_help": "Sélectionnez le point HASS.Agent de ce PC. Les activités attendent la disponibilité média, pas celle du système ou des applications.",
    "readback_unapproved": "Source non approuvée",
    "setup_native_route_only": "Routage des entrées TV/ampli — aucun lecteur natif distinct assigné",
    "remote_navigation": "Navigation",
    "remote_media": "Chaînes et lecture",
    "remote_numbers": "Clavier numérique",
    "remote_apps": "Applications et touches de couleur",
    "remote_more": "Autres touches",
    "harmony_owner": "Commande Harmony",
    "harmony_scope": "Harmony réserve les appareils déclarés tant que le hub est actif ou non vérifié. Arrêtez le hub pour utiliser les activités Premium concernées.",
    "harmony_activity": "Activité Harmony",
    "harmony_confirmed": "Le hub Harmony confirme son activité. Les appareils physiques ne sont pas vérifiés indépendamment.",
    "harmony_unavailable": "Activité Harmony indisponible",
    "multimedia": "Multimédia",
    "overview": "Vue d’ensemble",
    "rooms": "Pièces",
    "activities": "Activités",
    "insights": "Informations",
    "devices": "Appareils",
    "diagnostics": "Diagnostic",
    "overview_title": "Vue d’ensemble multimédia",
    "hero_overview": "Vos pièces et activités multimédias en un coup d’œil.",
    "hero_rooms": "Choisissez une pièce pour voir son état et ses commandes.",
    "hero_activities": "Configurez les activités, appareils et sources de chaque pièce.",
    "hero_devices": "Consultez les appareils sélectionnés et leur disponibilité.",
    "hero_diagnostics": "Vérifiez les retours d’état, les connexions et la reprise.",
    "hero_art_multimedia": "Salon contemporain lumineux avec installation home cinéma",
    "hero_art_activities": "Illustration d’un écran, amplificateur et sources multimédias",
    "hero_art_insights": "Illustration du diagnostic audiovisuel et des connexions",
    "room": "PIÈCE",
    "activity": "ACTIVITÉ",
    "settings": "Paramètres",
    "discovery": "Découverte",
    "settings_profiles": "Profils",
    "settings_floor_rooms": "Étages et pièces",
    "whole_home_setup": "Configurer toute la maison",
    "whole_home_draft": "Configurez étages, pièces, appareils et activités dans une seule session, puis enregistrez une fois.",
    "whole_home_unsaved": "Modifications non enregistrées",
    "whole_home_ha_floor": "Les étages et zones sont gérés par Home Assistant. Choisissez la zone HA réelle; les appareils sont approuvés uniquement par Foundation.",
    "whole_home_summary": "Modifications en cours",
    "whole_home_review": "Enregistrer",
    "whole_home_advanced": "Connexions natives avancées",
    "whole_home_back": "Retour à la configuration",
    "copy_yaml": "Copier le YAML",
    "paste_yaml": "Coller le YAML",
    "copy_issues": "Copier les problèmes",
    "copy_issues_manual": "Copier manuellement les détails des problèmes",
    "copy_diagnostics": "Copier les diagnostics",
    "clipboard_empty_copy": "Rien à copier.",
    "clipboard_copied": "Copié.",
    "clipboard_unavailable": "Presse-papiers indisponible. Sélectionnez et copiez le texte manuellement.",
    "clipboard_empty": "Le presse-papiers est vide.",
    "clipboard_pasted": "Collé. Les modifications ne sont pas enregistrées.",
    "clipboard_manual_paste": "Collez directement dans le champ de texte.",
    "whole_home_leave_warning": "La configuration n'est pas encore enregistrée. Utilisez Vérifier et enregistrer ou Annuler avant de quitter.",
    "whole_home_leave_title": "Modifications non enregistrées",
    "whole_home_keep_editing": "Poursuivre les modifications",
    "whole_home_discard_open": "Annuler et ouvrir",
    "whole_home_review_save": "Enregistrer",
    "whole_home_busy": "Home Assistant traite encore la configuration.",
    "power_not_approved": "Appareil non approuvé dans Foundation",
    "power_not_supported": "Aucune commande native marche/arrêt disponible",
    "choose_devices": "Choisir les appareils",
    "tune_actions": "Actions et ordre",
    "startup_position": "Position au démarrage",
    "move_step_up": "Avancer cette action",
    "move_step_down": "Retarder cette action",
    "floor_missing_help": "Aucun étage Home Assistant natif n’est publié pour cette pièce. Vérifiez l’affectation Zone/Étage dans HA ; Multimedia n’invente pas de localisation.",
    "settings_later": "Plus tard",
    "settings_yaml": "YAML",
    "settings_edit_all_yaml": "Modifier YAML",
    "settings_expected": "Cible",
    "settings_no_steps": "Aucune étape configurée",
    "settings_default_delay": "Délai par défaut",
    "settings_edit_steps": "Modifier les étapes",
    "settings_edit_step": "Modifier",
    "settings_add_step": "Ajouter une action",
    "settings_remove_activity": "Supprimer l'activité",
    "settings_remove_room": "Supprimer la pièce",
    "settings_activity_shortcuts": "Raccourcis de l'activité",
    "activity_button_home": "Accueil",
    "activity_button_guide": "Guide TV",
    "activity_button_channel_up": "Chaîne +",
    "activity_button_channel_down": "Chaîne −",
    "activity_button_volume_up": "Volume +",
    "activity_button_volume_down": "Volume −",
    "activity_button_mute": "Sourdine",
    "activity_button_ok": "OK",
    "activity_button_back": "Retour",
    "activity_button_info": "Info",
    "favorite": "Favori",
    "settings_wait_timeout": "délai maximal",
    "script_action_remote_key": "Télécommande",
    "script_action_source": "Entrée",
    "script_action_sound_mode": "Mode sonore",
    "script_action_volume": "Volume",
    "wh_msg_existing_device": "Choisissez l’appareil Home Assistant existant.",
    "wh_msg_native_room": "Choisissez la pièce dans Home Assistant.",
    "wh_msg_exact_discovered": "Associez l’appareil détecté exact.",
    "wh_msg_verified_input": "Choisissez une entrée native vérifiée pour cette activité.",
    "wh_msg_selected_object": "Seul l’objet sélectionné peut être modifié.",
    "wh_msg_unknown_room": "Pièce inconnue",
    "wh_msg_delay": "Le délai doit être compris entre 0 et 30000 ms",
    "wh_msg_configured_room": "Choisissez une pièce configurée",
    "wh_msg_unknown_discovered": "Appareil détecté inconnu",
    "wh_msg_room_device": "Choisissez un appareil existant dans la pièce",
    "wh_msg_default_delay": "Le délai par défaut doit être compris entre 0 et 30000 ms",
    "wh_msg_area_length": "Le nom de la zone de pièce doit contenir 1 à 80 caractères",
    "wh_msg_area_unregistered": "Cette zone n’est pas enregistrée dans Home Assistant",
    "wh_msg_defined_area": "Choisissez une zone de pièce définie",
    "wh_msg_compatible": "Choisissez un appareil natif compatible et exact",
    "wh_msg_already_assigned": "Cet appareil est déjà affecté à la pièce",
    "wh_msg_existing_physical": "Cet appareil possède déjà une identité physique ; vérifiez son affectation partagée",
    "wh_msg_foundation_not_selected": "Cet appareil natif exact n’est pas sélectionné dans Foundation",
    "wh_msg_power_behaviour": "Comportement d’alimentation inconnu",
    "wh_msg_wake_mode": "Mode Wake-on-LAN inconnu",
    "wh_msg_wake_authority": "Wake-on-LAN nécessite un appareil multimédia natif autorisé",
    "wh_msg_harmony_power": "L’alimentation du hub Harmony est uniquement accessible via la commande d’activité native",
    "wh_msg_no_verified_mac": "Aucune adresse MAC native vérifiée pour cette source exacte. Vérifiez le registre d’appareils Home Assistant et l’association Foundation actuelle.",
    "wh_msg_choose_mac": "Choisissez une adresse MAC native exacte et vérifiée avant d’activer Wake-on-LAN",
    "wh_msg_mac_match": "L’adresse MAC doit correspondre au registre d’appareils natif de Home Assistant pour cette source exacte",
    "wh_msg_ipv4": "Saisissez une destination IPv4 valide ou laissez vide pour la diffusion par défaut",
    "wh_msg_enable_wake": "Activez d’abord Wake-on-LAN",
    "wh_msg_udp_port": "Le port UDP doit être compris entre 1 et 65535",
    "wh_msg_one_device": "Au moins un appareil doit rester sélectionné",
    "wh_msg_volume": "Le volume doit être compris entre 0 et 1",
    "wh_msg_timeout": "Le délai d’attente doit être compris entre 1 et 300 s",
    "wh_msg_unsupported_input": "Saisie non prise en charge",
    "wh_msg_outside_scope": "Ce problème concerne un autre objet. Ouvrez ses propres paramètres.",
    "wh_msg_unrenderable": "La configuration importée ne peut pas être affichée. Corrigez d’abord la syntaxe ou la structure YAML.",
    "wh_msg_raw_pending": "Validez ou abandonnez les modifications YAML avancées avant de modifier la configuration graphique.",
    "wh_msg_invalid_config": "Configuration avancée invalide",
    "wh_msg_invalid_json": "La configuration avancée doit être un JSON valide",
    "wh_msg_no_suggestions": "Aucune suggestion de pièce native sûre disponible",
    "wh_msg_setup_preserved": "Configuration existante conservée ; vérifiez les exceptions de source indiquées",
    "wh_msg_exact_room": "Choisissez la pièce exacte avant de vérifier l’accès à la source",
    "wh_msg_exact_device": "Choisissez d’abord l’appareil détecté exact",
    "wh_msg_ambiguous_binding": "Association à la pièce ambiguë ou manquante. Vérifiez la source native et les affectations aux pièces.",
    "wh_msg_no_reviewable": "Aucune association native actuelle exacte ne peut être vérifiée en toute sécurité. Inspectez l’appareil et le fournisseur dans Découverte.",
    "wh_msg_room_first": "Choisissez d’abord une pièce",
    "wh_msg_not_assigned": "Cet appareil n’est pas affecté à cette pièce",
    "wh_msg_device_used": "Cet appareil est utilisé dans une activité. Supprimez ou modifiez d’abord l’activité",
    "wh_msg_unknown_selected": "Appareil sélectionné inconnu",
    "wh_msg_none_unassigned": "Aucune affectation supprimée : ",
    "wh_msg_room_assignment": "Choisissez une pièce pour l’affectation",
    "wh_msg_unknown_selected_logical": "Appareil logique sélectionné inconnu",
    "wh_msg_none_assigned": "Aucun appareil affecté : ",
    "wh_msg_create_room_first": "Créez une pièce avant d’affecter une source",
    "wh_msg_unknown_logical": "Appareil logique inconnu",
    "wh_msg_identity_changed": "L’identité de la source Foundation a changé ; rouvrez la configuration",
    "wh_msg_room_name": "Saisissez un nom de pièce valide",
    "wh_msg_room_exists": "Cette pièce existe déjà",
    "wh_msg_registered_area": "Choisissez une zone Home Assistant enregistrée",
    "wh_msg_area_name": "Saisissez un nom de zone de pièce valide",
    "wh_msg_area_exists": "Cette zone de pièce existe déjà",
    "wh_msg_unknown_area": "Zone de pièce inconnue",
    "wh_msg_unassign_area": "Désaffectez d’abord les appareils et activités de cette zone de pièce",
    "wh_msg_select_room": "Sélectionnez d’abord une pièce",
    "wh_msg_supported_source": "Choisissez une source prise en charge par Foundation",
    "wh_msg_conflicting_candidates": "Candidats Foundation en conflit pour cette entité native. Vérifiez la source dans Foundation avant de l’associer.",
    "wh_msg_native_assigned": "Cet appareil natif est déjà affecté à la pièce",
    "wh_msg_speech_source": "Choisissez la source existante compatible avec la synthèse vocale pour cet appareil partagé",
    "wh_msg_used_activity": "L’appareil est utilisé par une activité. Retirez-le d’abord de cette activité.",
    "wh_msg_activity_name": "Saisissez un nom d’activité",
    "wh_msg_activity_exists": "Cette activité existe déjà",
    "wh_msg_video_screen": "Les activités vidéo nécessitent un écran natif dans cette pièce",
    "wh_msg_tv_receiver": "Sélectionnez un téléviseur ou un ampli configuré pour cette activité",
    "wh_msg_player_console": "Choisissez une source de lecteur ou de console native dans cette pièce",
    "wh_msg_offered_input": "Choisissez une entrée réellement proposée par le téléviseur ou l’ampli natif sélectionné",
    "wh_msg_music_play": "Choisissez un lecteur multimédia natif prenant réellement en charge la lecture musicale",
    "wh_msg_activity_device": "Choisissez un appareil natif pour l’activité",
    "wh_msg_activity_devices": "Choisissez d’abord les appareils de l’activité",
    "wh_msg_not_linked": "Les appareils sélectionnés n’étaient pas affectés à cette pièce",
    "wh_msg_all_linked": "Tous les appareils sélectionnés sont déjà affectés à cette pièce",
    "related_native_roles": "Rôles natifs associés",
    "wh_ambiguous_binding": "Plusieurs rôles enregistrés correspondent à cet appareil natif. Vérifiez les affectations aux pièces avant de les modifier.",
    "script_action_mute": "Couper / Rétablir le son",
    "script_action_play": "Lecture",
    "script_action_pause": "Pause",
    "script_action_delay": "Attendre",
    "script_action_wait_until": "Attendre jusqu'à",
    "settings_add_stop_step": "Ajouter une commande d'arrêt",
    "settings_automatic_start": "Démarrage automatique",
    "settings_ensure_ready": "Allumer / vérifier prêt",
    "settings_cec_wake": "Démarrage HDMI-CEC, vérifier la disponibilité",
    "settings_automatic_stop": "Éteindre automatiquement si aucune autre activité ne nécessite cet appareil",
    "settings_stop_actions": "Commandes d'arrêt",
    "settings_delay_inherited": "Par défaut",
    "settings_delay_override": "Exception",
    "insights_explainer": "Identifiez les pièces nécessitant une intervention et les actions sûres.",
    "insights_attention": "Intervention nécessaire",
    "insights_unavailable": "Un appareil est indisponible ou non approuvé.",
    "insights_devices_not_approved": "appareils nécessitent l'approbation Foundation",
    "insights_devices_offline": "appareils natifs sont hors ligne",
    "insights_review_device": "Vérifier l'appareil natif",
    "insights_review_route": "Vérifier le chemin de l'activité",
    "insights_native_offline_help": "La source native est indisponible. Vérifiez l'appareil exact et son état Home Assistant sans modifier une autre liaison Foundation.",
    "insights_route_help": "L'entrée native diffère de la cible de l'activité. Vérifiez ce chemin précis sans déduire de liaison HDMI.",
    "insights_target_mismatch": "L'état observé diffère de l'état attendu.",
    "insights_no_issue": "Aucun problème signalé par Multimedia.",
    "insights_open_room": "Ouvrir la pièce",
    "insights_details": "Détails et diagnostics",
    "settings_save": "Enregistrer",
    "settings_rooms_hint": "Pièces et appareils associés",
    "settings_devices_hint": "Gérer chaque appareil une seule fois, même sans pièce",
    "settings_activities_hint": "TV, musique, jeux et autres activités",
    "settings_discovery_hint": "Trouvez les appareils compatibles, ajoutez-les ou affectez-les à une pièce, puis enregistrez.",
    "settings_open_discovery": "Découvrir les appareils",
    "settings_admin_help": "Demandez à votre administrateur Home Assistant de configurer les appareils.",
    "settings_correct_draft": "Brouillon non enregistré. Corrigez le problème et réessayez.",
    "settings_unsaved": "Modifications non enregistrées",
    "settings_native_details": "Détails des appareils et entrées",
    "settings_apply_draft": "Appliquer au brouillon",
    "settings_cancel_draft": "Annuler toutes les modifications",
    "settings_empty": "Aucun élément configuré",
    "settings_unassigned": "Sans étage",
    "remote_buttons": "Boutons",
    "remote_minimal": "Minimal",
    "remote_enter": "Entrée",
    "remote_text": "Texte",
    "remote_text_unavailable": "La saisie de texte n'est pas prise en charge par cet appareil.",
    "remote_text_placeholder": "Texte du champ actif sur la TV",
    "remote_text_send": "Envoyer le texte",
    "remote_not_supported": "Cet appareil ne propose pas ces touches.",
    "hero_settings": "Configurez les pièces, appareils et scripts d'activité.",
    "hero_insights": "Comprenez les réussites, les erreurs et les actions de reprise sûres.",
    "manage": "Gérer les pièces et activités",
    "context": "Contexte",
    "events": "Événements",
    "notifications": "Notifications",
    "planning": "Planification",
    "refresh": "Actualiser",
    "collapse": "Réduire",
    "shared_unavailable": "Carte partagée indisponible",
    "loading": "Chargement…",
    "overdue": "En retard",
    "deadline": "Échéance",
    "no_upcoming": "Aucune activité à venir",
    "plan_unknown": "État de planification indisponible",
    "backend_unavailable": "Backend indisponible",
    "not_published": "Non publié",
    "not_ready": "Backend multimédia non prêt",
    "setup_help": "Terminez la sélection des appareils dans Foundation, configurez votre pièce dans Multimedia, puis actualisez ce tableau de bord.",
    "configured_rooms": "Pièces visibles",
    "active": "Actif",
    "activity_state": "État des activités",
    "playback": "Lecture",
    "playing_readback": "État de lecture confirmé",
    "attention": "Attention",
    "review_rooms": "Pièces à vérifier",
    "partial_rooms": "Certains états de pièce sont indisponibles ou ambigus.",
    "rooms_activities": "Pièces et activités",
    "floor_navigation": "Filtrer les pièces par étage",
    "all_floors": "Tous les étages",
    "compact_room_help": "Choisissez l’étage, puis ouvrez uniquement la pièce voulue. Son état reste visible.",
    "no_floor_rooms": "Aucune pièce à cet étage",
    "choose_other_floor": "Choisissez un autre étage ou tous les étages.",
    "error_detail": "Détails techniques de l’erreur",
    "device_unavailable": "Appareil indisponible",
    "setup_rooms": "Pièce, appareils et activités",
    "setup_help_short": "Consultez les appareils et routes. Modifiez-les dans la configuration Multimedia native.",
    "setup_devices": "Appareils associés",
    "setup_activity": "Configurer l’activité",
    "setup_manage": "Gérer la configuration",
    "setup_room_details": "Pièce et commandes",
    "active_first": "Pièces actives en premier. Changez d’activité sans sélectionner les appareils HDMI individuellement.",
    "all_rooms": "Toutes les pièces",
    "no_rooms": "Aucune pièce configurée",
    "create_room": "Créez une pièce Multimedia après la sélection technique dans Foundation.",
    "no_activity": "Aucune activité",
    "no_activities": "Aucune activité configurée",
    "stop_activity": "Arrêter l’activité",
    "recover": "Fix It / Rétablir",
    "cec_device": "HDMI-CEC activé (appareil)",
    "cec_activity": "Lien HDMI-CEC vérifié",
    "cec_skips": "Automatisé par HDMI-CEC",
    "target_state": "État souhaité et retour natif",
    "target_expected": "Attendu",
    "target_actual": "Observé",
    "target_attention": "Correction nécessaire",
    "target_observed": "Observé dans HA (pas preuve physique)",
    "setup_cec_devices": "Délai d'allumage / HDMI-CEC",
    "setup_tv_wake": "Réveil TV Wake-on-LAN",
    "setup_harmony_owner": "Commande Harmony / Premium",
    "setup_speech_endpoint": "Notifications vocales",
    "setup_cec_activity": "Configurer un lien HDMI-CEC",
    "details": "Détails",
    "room_control": "Commande de la pièce",
    "room_ownership": "Les pièces sont configurées dans Multimedia ; les appareils sources restent gérés par leurs intégrations HA.",
    "configure_room": "Configurez une pièce dans l’intégration Multimedia.",
    "now_playing": "Lecture en cours",
    "media_ready": "Prêt pour la lecture",
    "media_needs_configuration": "Configuration requise",
    "media_no_source_metadata": "Cette source ne publie pas de détails média",
    "media_route_unconfirmed": "Lecture observée — liaison vers cette pièce non confirmée",
    "media_artwork": "Illustration du média",
    "artist_unknown": "Artiste non disponible",
    "no_playback": "Aucune lecture confirmée",
    "playback_help": "La lecture est affichée uniquement lorsqu’une source configurée signale une lecture.",
    "volume_unknown": "Volume non disponible",
    "on": "Allumé",
    "off": "Éteint",
    "volume_down": "Volume −",
    "volume_up": "Volume +",
    "play": "Lire",
    "pause": "Pause",
    "stop": "Arrêter",
    "previous": "Précédent",
    "next": "Suivant",
    "input": "Entrée",
    "sound_mode": "Mode sonore",
    "volume": "Volume",
    "mute": "Couper le son",
    "unmute": "Rétablir le son",
    "add_player": "Ajouter un lecteur",
    "leave_group": "Quitter le groupe",
    "unavailable": "Indisponible",
    "select": "Sélectionner",
    "remote_keys": "Télécommande",
    "shared_source": "Source partagée",
    "native_area": "Pièce enregistrée dans HA",
    "used_in": "Utilisée dans",
    "grouped": "Groupé",
    "players": "lecteurs",
    "device_controls": "Commandes des appareils",
    "connected_devices": "Appareils associés",
    "connected": "Connecté",
    "native_device": "Ouvrir les commandes multimédias",
    "routes": "Routes d’entrée",
    "no_routes": "Aucune route explicite",
    "route_help": "Sélectionnez les entrées physiques disponibles dans la configuration Multimedia.",
    "activities_help": "Seules les activités configurées et les routes sources approuvées sont utilisables.",
    "no_active_activity": "Aucune activité active",
    "devices_roles": "Appareils et rôles",
    "device_help": "Sélectionnés dans Foundation puis associés aux pièces et activités dans Multimedia.",
    "device": "Appareil",
    "role_room": "Rôle / pièce",
    "native_state": "État natif",
    "approved": "Approuvé",
    "review": "À vérifier",
    "no_devices": "Aucun appareil",
    "no_bound": "Aucun appareil associé dans Multimedia.",
    "runtime_diagnostics": "Diagnostic d’exécution",
    "diag_help": "Phase, retour d’état et associations Foundation fournis par le backend.",
    "phase": "Phase d’exécution",
    "approvals": "Approbations des sources Foundation",
    "valid": "Valide",
    "confirmed_playback": "Lecture confirmée",
    "not_confirmed": "Non confirmé",
    "technical": "Identités techniques des sources",
    "playing": "En lecture",
    "idle": "Inactif",
    "unknown": "Inconnu",
    "starting": "Démarrage",
    "stopping": "Arrêt",
    "ready": "Prêt",
    "recovery": "Rétablissement nécessaire",
    "error": "Erreur",
    "action_unavailable": "Action indisponible. Vérifiez les appareils sélectionnés et leurs capacités.",
    "waiting": "En attente du résultat de cette commande…",
    "confirmed": "Le backend a confirmé cette commande.",
    "submitted": "Commande envoyée. Le résultat physique n’est pas confirmé.",
    "failed": "Commande terminée avec des appareils non confirmés.",
    "cancelled": "Commande interrompue par une nouvelle demande.",
    "result_unknown": "Aucun résultat correspondant reçu. Vérifiez l’état réel de l’appareil.",
    "wh_manage_areas": "Créer, modifier ou supprimer les étages et zones dans Home Assistant",
    "wh_enable_controls": "Activer les commandes Premium natives après vérification et enregistrement",
    "wh_auto_wol": "Automatique · utiliser le WoL configuré pour l’allumage",
    "wh_global_delay": "Délai par défaut entre les étapes (ms)",
    "wh_review_one_link": "Vérifier ce lien (test d’un appareil)",
    "wh_native_no_wol": "Utiliser l’allumage natif HA (sans remplacement WoL)",
    "wh_choose_actual": "Choisir l’appareil réel pour ce rôle",
    "wh_wol_lan": "Wake-on-LAN · MAC + IPv4 LAN facultative",
    "wh_native_identity": "Identité native et entités associées",
    "wh_subdivisions": "Zones de pièce (subdivisions facultatives)",
    "wh_step_actions": "Actions et ordre",
    "wh_open_native": "Ouvrir le lecteur natif Home Assistant",
    "wh_wol_optional": "Wake-on-LAN · facultatif par appareil",
    "wh_actual_input": "Sélectionner la source / entrée HDMI réelle",
    "wh_cec_enabled": "HDMI-CEC activé pour cet appareil",
    "wh_dell_registrations": "Enregistrements locaux des écrans Dell",
    "wh_open_settings": "Ouvrir Pièces et appareils dans les paramètres",
    "wh_compatible_native": "Choisir un appareil natif compatible",
    "wh_discovery_heading": "Détection et affectation des appareils",
    "wh_mac_verified": "Adresse MAC (native vérifiée)",
    "wh_choose_input": "Choisir une entrée native vérifiée",
    "wh_categories": "Catégories d’objets Multimedia",
    "wh_unassign_selected": "Retirer les affectations sélectionnées",
    "wh_foundation_source": "Source prise en charge par Foundation",
    "wh_ipv4_optional": "Destination IPv4 (facultative)",
    "wh_native_home_area": "Zone Home Assistant native",
    "wh_choose_discovered_source": "Choisir une source détectée",
    "wh_activity_method": "Configuration de l’activité",
    "wh_create_activity": "Créer une activité configurée",
    "wh_advanced_activity": "Paramètres avancés de l’activité",
    "wh_select_discovered": "Sélectionner un appareil détecté",
    "wh_review_permission": "Vérifier les droits de commande",
    "wh_assigned_room": "Affecté à la pièce sélectionnée",
    "wh_step_devices": "Appareils concernés",
    "wh_edit_cast_order": "Modifier les appareils et l’ordre de démarrage",
    "wh_native_wake": "Native / réveil configuré",
    "wh_wait_state": "Attendre l’état HA réel",
    "wh_temporarily_unavailable": "Temporairement indisponible",
    "wh_assign_selected": "Affecter les appareils sélectionnés",
    "wh_verified_mac": "Utiliser une adresse MAC native vérifiée",
    "wh_choose_mac": "Choisir l’adresse MAC native exacte",
    "wh_unassign_room": "Retirer l’affectation à cette pièce",
    "wh_assign_supported": "Affecter un appareil pris en charge",
    "wh_route_target": "TV / ampli pour le routage",
    "wh_passive": "Passif · observation uniquement",
    "wh_ha_floor_area": "Étage / zone HA native",
    "wh_advanced_room": "Paramètres avancés de la pièce",
    "wh_cec_policy": "Politique HDMI-CEC de l’appareil",
    "wh_native_device_identity": "Identité native de l’appareil",
    "wh_passive_observe": "Passif (observation uniquement)",
    "wh_stop_actions": "Actions d’arrêt / tout éteindre",
    "wh_cec_relationships": "Relations HDMI-CEC",
    "wh_action_editor": "Éditeur d’actions détaillé",
    "wh_no_displays": "Aucun écran enregistré",
    "wh_receiver_zone": "Ampli / zone audio",
    "wh_announcements": "Annonces sur haut-parleur",
    "wh_verified_input": "Entrée native vérifiée",
    "wh_remote_mapping": "Affectation des touches de télécommande",
    "wh_link_room": "Lier une pièce Multimedia",
    "wh_wake_settings": "Paramètres de réveil",
    "wh_foundation_candidate": "Candidat Foundation",
    "wh_room_area_optional": "Zone de pièce (facultatif)",
    "wh_enable_ux": "Activer Multimedia UX",
    "wh_shared_rooms": "Partagé entre les pièces",
    "wh_after_power": "Après allumage (ms)",
    "wh_shortcuts": "Raccourcis en un geste",
    "wh_floor_missing": "Étage non publié",
    "wh_discovered": "Appareils détectés",
    "wh_destination": "Choisir la destination",
    "wh_choose_activity": "Choisir une activité",
    "wh_discovered_device": "Appareil détecté",
    "wh_room_configure": "Pièce à configurer",
    "wh_override_delay": "Délai spécifique ms",
    "wh_approved": "Commande autorisée",
    "wh_all_types": "Tous les types d’appareils",
    "wh_zone": "Zone dans la pièce",
    "wh_ipv4": "Destination IPv4",
    "wh_add_start": "Ajouter une action de démarrage",
    "wh_clear_selection": "Effacer la sélection",
    "wh_native_power": "Allumage natif",
    "wh_select_device": "Choisir un appareil",
    "wh_power_behaviour": "Comportement d’alimentation",
    "wh_power_method": "Méthode d’allumage",
    "wh_add_stop": "Ajouter une action d’arrêt",
    "wh_choose_source": "Choisir une source",
    "wh_assigned_rooms": "Pièces affectées",
    "wh_assign_room": "Affecter à une pièce",
    "wh_inspect_source": "Inspecter la source",
    "wh_home_structure": "Structure du domicile",
    "wh_native_ha_area": "Zone HA native",
    "wh_no_native_area": "Aucune zone native",
    "wh_rename_display": "Renommer un écran",
    "wh_remove_display": "Supprimer un écran",
    "wh_all_supported": "Tous les appareils pris en charge",
    "wh_choose_room": "Choisir une pièce",
    "wh_new_room_area": "Nouvelle zone de pièce",
    "wh_add_room_area": "Ajouter une zone de pièce",
    "wh_assign_device": "Affecter un appareil",
    "wh_remove_device": "Supprimer l’appareil",
    "wh_start_actions": "Actions de démarrage",
    "wh_remove_action": "Supprimer l’action",
    "wh_activity_name": "Nom de l’activité",
    "wh_not_assigned": "Non affecté",
    "wh_needs_review": "À vérifier",
    "wh_display_name": "Nom affiché",
    "wh_tv_display": "TV / écran",
    "wh_remote_hub": "Télécommande / hub",
    "wh_watch_source": "Regarder une source",
    "wh_listen_music": "Écouter de la musique",
    "wh_add_display": "Ajouter un écran",
    "wh_add_device_native": "Ajouter un appareil",
    "wh_device_catalog_empty": "Aucun appareil configuré. Ajoutez un appareil ou un écran LAN ; associez une pièce plus tard.",
    "wh_room_device_details": "Lien à la pièce",
    "wh_wol_testing": "Test du Wake-on-LAN enregistré…",
    "wh_wol_awaiting": "En attente du résultat natif",
    "wh_wol_result_not_tested": "Aucun résultat de test",
    "wh_wol_result_submitted": "Envoyé ; réveil non confirmé",
    "wh_wol_result_native_observed": "Réveil natif observé ; pas de preuve physique indépendante",
    "wh_wol_result_native_already_ready": "Appareil natif déjà prêt avant le test",
    "wh_wol_test_unavailable": "Test natif indisponible ; vérifier la pièce, le mode d’alimentation et l’autorisation enregistrés.",
    "wh_test_saved_wol": "Tester le Wake-on-LAN enregistré",
    "wh_save_wol_first": "Enregistrez puis rouvrez cet appareil pour tester les paramètres enregistrés.",
    "wh_clear_wol": "Supprimer la configuration Wake-on-LAN",
    "wh_expert_yaml": "Expert YAML",
    "wh_configured": "Configuré",
    "wh_unassigned": "Non affecté",
    "wh_classified": "Classé",
    "wh_native_mac": "Adresse MAC native",
    "wh_volume_scale": "Volume 0–1",
    "wh_native_key": "Touche native",
    "wh_whole_room": "Toute la pièce",
    "wh_watch_hdmi": "Regarder HDMI",
    "wh_available": "Disponible",
    "wh_room_name": "Nom de la pièce",
    "wh_area_name": "Nom de la zone",
    "wh_timeout": "Délai maximal s",
    "wh_play_game": "Jouer",
    "wh_work_on_pc": "Travailler sur PC / SIM Racing",
    "wh_optional_display": "Écran (facultatif)",
    "wh_no_display": "Sans écran",
    "wh_port": "Port UDP",
    "wh_delay": "Délai ms",
    "wh_watch_tv": "Regarder la TV",
    "wh_no_room": "Aucune pièce",
    "wh_search": "Rechercher",
    "wh_status": "État",
    "wh_action": "Action",
    "wh_assign": "Affecter",
    "wh_remove": "Supprimer",
    "wh_power": "Alimentation",
    "wh_type": "Type",
    "wh_pick": "Choisir",
    "wh_role": "Rôle",
    "wh_name": "Nom",
    "wh_room": "Pièce",
    "wh_unreadable": "Impossible de lire la configuration Multimedia enregistrée.",
    "wh_review_links": "Vérifiez les liens natifs exacts sans remplacer les pièces ni démarrer les appareils.",
    "wh_no_proposals": "Aucune proposition automatique de pièce non ambiguë. Les pièces existantes sont conservées. Créez ou modifiez une pièce dans les paramètres avec une vraie zone Home Assistant. La détection native reste disponible.",
    "wh_one_device": "Un appareil logique par endpoint réel. Les télécommandes natives et entités associées restent liées, sans duplication. Les filtres ne suppriment aucun appareil.",
    "wh_no_candidates": "Aucun candidat pris en charge publié ou aucun appareil ne correspond aux filtres. Modifiez les filtres ou vérifiez la détection Foundation.",
    "wh_display_multiple": "Cet écran est lié à plusieurs pièces. Vérifiez son emplacement physique et retirez uniquement un lien incorrect. Rien n’est réaffecté automatiquement.",
    "wh_assign_to_configure": "Affectez cet appareil à la pièce sélectionnée pour configurer les commandes. La détection seule ne déclenche aucune commande physique.",
    "wh_pick_detail": "Choisissez un appareil dans le tableau pour consulter ses sources natives et configurer son rôle, son alimentation et CEC.",
    "wh_no_rooms": "Aucune pièce configurée",
    "wh_ha_locations": "HA gère ces emplacements. Rouvrez les paramètres Multimedia après toute modification dans HA.",
    "wh_subdivision_help": "Regroupez les installations AV dans une pièce. Les zones de pièce ne créent pas de zones HA ni de contrôleurs natifs.",
    "wh_single_save": "Le lien de source et le choix de commande sont vérifiés et enregistrés ensemble dans Multimedia, sans assistant Foundation séparé.",
    "wh_exact_permissions": "Autorisé uniquement pour cette identité Foundation/native exacte et enregistrée. Les droits et capacités HA sont revérifiés avant chaque commande.",
    "wh_preserve_role": "Le rôle dans la pièce et les références d’activité sont conservés. Un appareil de remplacement nécessite une nouvelle autorisation. Aucun appareil n’est démarré.",
    "wh_no_compatible": "Aucun appareil natif compatible détecté. Vérifiez l’intégration Home Assistant et actualisez la détection.",
    "wh_link_missing": "Lien d’appareil manquant. Choisissez un appareil natif existant ci-dessus.",
    "wh_link_review": "Le lien enregistré doit être vérifié. Sélectionnez son candidat natif actuel.",
    "wh_approval_pending": "Appareil lié ; autorisation de commande en attente.",
    "wh_linked_offline": "Appareil lié mais actuellement indisponible. Conservez son identité et vérifiez sa connectivité native si nécessaire.",
    "wh_passive_wol": "Le mode passif désactive l’allumage direct. Choisissez le comportement natif pour utiliser le WoL.",
    "wh_separate_cec_wol": "HDMI-CEC et Wake-on-LAN sont distincts. Les appareils physiques partagés gardent une seule politique d’alimentation et CEC.",
    "wh_input_help": "Seule la liste réelle des entrées natives est sélectionnable. Les câbles HDMI/CEC ne sont jamais supposés.",
    "wh_dell_help": "Les modifications restent dans ce brouillon jusqu’à l’enregistrement. La détection native suit l’enregistrement.",
    "wh_found": "Détectés",
    "wh_supported_devices": "appareils pris en charge",
    "wh_unassigned_draft": "non affectés dans ce brouillon",
    "wh_selected": "sélectionnés",
    "wh_review_setup": "Vérifier la configuration proposée du domicile",
    "wh_saved_link": "lien d’appareil enregistré",
    "wh_saved_links": "liens d’appareils enregistrés",
    "wh_routes_review": "routes ou emplacements à vérifier",
    "wh_pending_approval": "autorisation de commande en attente",
    "wh_no_longer_selected": "plus sélectionné dans Foundation",
    "wh_native_control": "Commande native",
    "wh_floor": "Étage",
    "wh_unknown_device": "Appareil inconnu",
    "wh_native_device": "Appareil natif",
    "wh_exact_source": "demandée pour cette source exacte",
    "wh_not_yet_approved": "pas encore autorisée dans ce brouillon",
    "wh_candidate_missing": "candidat actuel introuvable ; sélectionnez-le dans Appareils",
    "wh_registry_review": "vérifier l’identité exacte du registre avant enregistrement",
    "wh_unknown_provider": "fournisseur inconnu",
    "wh_area_not_assigned": "Zone non affectée",
    "wh_verified_macs": "Adresses MAC vérifiées",
    "wh_no_mac": "aucune publiée par HA natif",
    "wh_wol_help": "Le WoL est utilisé automatiquement à l’allumage et au démarrage d’une activité s’il est configuré et autorisé. Le test Wake-on-LAN se trouve sur l’appareil logique HA natif. L’enregistrement n’envoie aucun paquet ; l’arrêt reste natif. Le réveil nécessite le service HA Wake-on-LAN et un retour d’état récent.",
    "wh_ha_owns_locations": "La création, le renommage et la suppression des étages et zones restent dans Home Assistant.",
    "wh_not_in_list": "absent de la liste native actuelle",
    "wh_route_pending": "Entrée pas encore vérifiée. Contrôle lorsque l’appareil est disponible.",
    "wh_count_room": "pièce",
    "wh_count_rooms": "pièces",
    "wh_count_device": "appareil",
    "wh_count_devices": "appareils",
    "wh_count_activity": "activité",
    "wh_count_activities": "activités",
    "capture_title": "Capturer les réglages actuels",
    "capture_refresh": "Actualiser les appareils actifs",
    "capture_help": "Configurez d’abord vos appareils avec leurs commandes natives. Sélectionnez les appareils dont les entrées et modes audio actuels doivent être capturés.",
    "capture_volume": "Inclure le volume actuel",
    "capture_mute": "Inclure l’état de sourdine actuel",
    "capture_create": "Créer une activité depuis l’état actuel",
    "capture_update": "Mettre à jour l’activité depuis l’état actuel",
    "capture_review": "Vérifiez les actions proposées avant l’enregistrement. La capture n’envoie aucune commande et ne lance aucun contenu.",
    "config_retry_save": "Arrêtez uniquement l’activité concernée si nécessaire, puis réessayez l’enregistrement. Votre brouillon est conservé."
  }
};
function rhiMmText(hass,key){return rhiUxTranslate(RHI_MM_TEXT,key,{locale:hass?.locale?.language||hass?.language||'en'});}

// Presentation-neutral projection only. Do not infer raw vendor entities or backend truth.
function rhiMmPresentation(contract) {
  if (!contract.ready) return {ready:false,reason:contract.reason,rooms:[],summary:null};
  return {
    ready:true,backendVersion:contract.backendVersion,unavailable:contract.unavailable,
    // Counts describe only the native room rows visible to this HA client.
    summary:{room_count:contract.rooms.length,
      active_rooms:contract.rooms.filter(room=>room.active).length,
      playing_rooms:contract.rooms.filter(room=>room.playing).length,
      attention_rooms:contract.rooms.filter(room=>room.attention).length},
    rooms:[...contract.rooms].sort((a,b) => Number(Boolean(b.active))-Number(Boolean(a.active)) || a.name.localeCompare(b.name))
  };
}

// Visual grouping only. Keep every backend role and command key intact.
function rhiMmRoomDeviceGroups(room){
  const groups=new Map(),cast=new Set(room.activities?.find(a=>a.id===room.activity_id&&a.active)?.device_keys||[]);
  const rank=d=>Number(d.key===room.harmony_controller)*8+Number(d.foundation_approved===true)*4+
    Number(cast.has(d.key))*2+Number(d.available===true);
  for(const d of room.devices||[]){
    const key=d.asset_id&&d.physical_id&&d.entity_id?
      JSON.stringify([d.asset_id,d.physical_id,d.entity_id]):'role:'+d.key;
    const group=groups.get(key);
    if(!group){groups.set(key,{device:d,related:[]});continue;}
    if(rank(d)>rank(group.device)){group.related.push(group.device);group.device=d;}
    else group.related.push(d);
  }
  const rows=[...groups.values()];
  const players=rows.filter(g=>g.device.entity_id?.startsWith('media_player.'));
  return rows.filter(g=>{
    const d=g.device;
    if(!d.entity_id?.startsWith('remote.')||!d.foundation_approved||!d.native_device_id||
        !d.source_integration||d.source_integration==='harmony'||d.key===room.harmony_controller)return true;
    const matches=players.filter(({device:p})=>p.foundation_approved&&
      p.native_device_id===d.native_device_id&&p.source_integration===d.source_integration&&
      (p.room_area||'')===(d.room_area||''));
    // A remote related to multiple independent players/zones is not guessed.
    if(matches.length!==1)return true;
    matches[0].related.push(d,...g.related);return false;
  });
}
function rhiMmRoomStatus(room,hass) {
  if(room?.attention&&['idle','active'].includes(room.phase))return rhiMmText(hass,'attention');
  if(room?.phase==='idle'&&room.native_status)return rhiMmText(hass,(['playing','on','idle','off','unknown'].includes(room.native_status)?room.native_status:'unknown'));
  const phases = {
    idle:'unknown', starting:'starting', stopping:'stopping', active:'ready',
    partial:'attention', interrupted:'recovery', error:'error'
  };
  return rhiMmText(hass,phases[room?.phase] || 'unknown');
}

function rhiMmActivityIcon(activityId = '') {
  // Icon is pure decoration; capabilities, labels and command truth come from the backend.
  const id=String(activityId).toLowerCase();
  if (id.includes('music') || id.includes('radio') || id.includes('audio')) return 'mdi:music';
  if (id.includes('game') || id.includes('xbox') || id.includes('playstation')) return 'mdi:controller';
  if (id.includes('tv') || id.includes('television')) return 'mdi:television';
  return 'mdi:play-circle-outline';
}

function rhiMmMediaSubtitle(room,hass) {
  if (room.now_playing?.title) return [room.now_playing.title,room.now_playing.artist].filter(Boolean).join(' · ');
  if (room.activity_name) return room.activity_name;
  return rhiMmRoomStatus(room,hass);
}


function rhiMmRoleLabel(hass,role){
  return ['display','receiver','amplifier','player','source','remote'].includes(role)
    ?rhiMmText(hass,'role_'+role):rhiMmText(hass,'device');
}
function rhiMmStateLabel(hass,state){
  if(['on','off','idle','playing','unknown','unavailable'].includes(state))return rhiMmText(hass,state);
  if(['paused','standby','buffering'].includes(state))return rhiMmText(hass,'state_'+state);
  return rhiMmText(hass,'unknown');
}


const RHI_MM_PC_KEYS=['UP','DOWN','LEFT','RIGHT','ENTER','ESC','TAB','SPACE','HOME','END','PAGEUP','PAGEDOWN','BACKSPACE','DELETE',...Array.from({length:10},(_,i)=>String(i)),...Array.from({length:12},(_,i)=>'F'+(i+1))];
const RHI_MM_WHOLE_TYPES=['watch_tv','watch_hdmi','watch_source','listen_music','play_game','work_on_pc'];
const RHI_MM_WHOLE_STEPS=['source','volume','mute','sound_mode','play','pause','remote_key','delay','wait_until'];
function rhiMmWholeFromStep(step){
  const yaml=(step?.data_schema||[]).find(x=>x.name==='yaml_text');
  const raw=yaml?.description?.suggested_value??yaml?.default;
  const doc=JSON.parse(raw);
  if(!doc||typeof doc!=='object'||Array.isArray(doc)||!doc.rooms||typeof doc.rooms!=='object')
    throw Error('Invalid native whole-home configuration');
  const context=step.description_placeholders||{};
  const areas=JSON.parse(context.areas_json||'{}');
  const floors=JSON.parse(context.floors_json||'{}');
  const areaFloors=JSON.parse(context.area_floors_json||'{}');
  const sources=JSON.parse(context.sources_json||'[]');
  const computerIO=JSON.parse(context.computer_io_json||'[]');
  const captureCandidates=JSON.parse(context.capture_candidates_json||'{}');
  const savedWolTests=JSON.parse(context.saved_wol_tests_json||'{}');
  const logicalDevices=JSON.parse(context.logical_devices_json||'[]');
  const proposedRooms=JSON.parse(context.proposed_rooms_json||'{}');
  const proposalExceptions=JSON.parse(context.proposal_exceptions_json||'[]');
  const localScope=JSON.parse(context.expert_scope_json||'null');
  const deviceCatalog=context.device_catalog_json!==undefined?JSON.parse(context.device_catalog_json):null;
  const deviceContract=JSON.parse(context.device_contract_json||'null');
  const room=localScope?.[1]||Object.keys(doc.rooms)[0]||'';
  const tab=localScope?({room:'rooms',device:'devices',activity:'activities'})[localScope[0]]:'discovery';
  const draft={doc,areas,floors,areaFloors,sources,computerIO,captureCandidates,savedWolTests,logicalDevices,proposedRooms,proposalExceptions,localScope,room,deviceCatalog,deviceContract,deviceDetail:'',roomDeviceEditor:false,
    device:localScope?.[0]==='device'?localScope[2]:'',activity:localScope?.[0]==='activity'?localScope[2]:'',tab,
    validationDetail:context.validation_detail||'',validationIssues:JSON.parse(context.validation_issues_json||'[]'),
    catalogFilter:'all',catalogType:'all',catalogQuery:'',bulkRoom:room,selectedAssets:[],detailAsset:'',dirty:false,error:'',newRoom:'',newRoomArea:'',newArea:Object.keys(areas)[0]||'',newSource:'',
    newPcApplication:'',newActivity:'',newType:'watch_tv',newActivityTarget:'',newActivityInput:'',newActivitySource:'',activityCreateMode:'capture',captureDevices:[],captureVolume:false,captureMute:false};
  rhiMmWholeInstall(draft,doc,deviceCatalog);
  return draft;
}

// One transient semantic draft. The existing room widgets see a lightweight
// relationship view, not a second record or a synchronization mechanism.
// The only owning fields in a room are the server-defined membership fields.
const rhiMmOwn=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
function rhiMmMembershipFields(d){return d.deviceContract?.membership_fields||['role','name','room_area'];}
function rhiMmAssetId(device){return device.asset_ref||device.asset_id||device.physical_id||device.entity;}
function rhiMmWholeLocalFields(d,device){
  return Object.fromEntries(rhiMmMembershipFields(d).filter(k=>rhiMmOwn(device,k)).map(k=>[k,device[k]]));
}
function rhiMmWholeSharedFields(d,device){
  return Object.fromEntries(Object.entries(device).filter(([k])=>k!=='asset_ref'&&k!=='device_label'&&!rhiMmMembershipFields(d).includes(k)));
}
function rhiMmWholeSame(a,b){
  if(a===b)return true;
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length&&keys.every(k=>rhiMmOwn(b,k)&&rhiMmWholeSame(a[k],b[k]));
}
function rhiMmWholeLink(d,asset,membership){
  const owner=d.deviceCatalog[asset],local=rhiMmWholeLocalFields(d,membership);
  if(!owner)throw Error('Missing configured Device reference');
  const isLocal=key=>rhiMmMembershipFields(d).includes(key);
  const visible=key=>key!=='device_label'&&key!=='asset_ref';
  return new Proxy(local,{
    get(target,key){return key==='asset_ref'?asset:isLocal(key)?target[key]:visible(key)?owner[key]:undefined;},
    set(target,key,value){
      if(!visible(key)||key==='__proto__'||key==='constructor'||key==='prototype')return false;
      (isLocal(key)?target:owner)[key]=value;return true;
    },
    deleteProperty(target,key){return visible(key)&&delete (isLocal(key)?target:owner)[key];},
    ownKeys(target){return [...new Set([...Object.keys(target),...Object.keys(owner).filter(visible)])];},
    has(target,key){return key==='asset_ref'||visible(key)&&rhiMmOwn(isLocal(key)?target:owner,key);},
    getOwnPropertyDescriptor(target,key){
      const obj=isLocal(key)?target:owner;
      return visible(key)&&rhiMmOwn(obj,key)?{configurable:true,enumerable:true,writable:true,value:obj[key]}:undefined;
    }
  });
}
function rhiMmWholeInstall(d,document,retained=null){
  // Exact scoped expert documents intentionally keep their old local view.
  // Invalid expanded imports stay repairable, without picking a winner.
  const copy=JSON.parse(JSON.stringify(document));
  const canonical=rhiMmOwn(copy,'device_catalog');
  if(d.localScope&&!canonical){d.doc=copy;d.deviceCatalog=null;d.canonicalWire=false;return;}
  const catalog=Object.assign(Object.create(null),canonical?copy.device_catalog:retained||{});
  const roomRows=Object.values(copy.rooms||{});
  const seen=Object.create(null);
  if(!canonical){
    for(const room of roomRows)for(const device of Object.values(room.devices||{})){
      const asset=rhiMmAssetId(device),shared=rhiMmWholeSharedFields(d,device);
      if(!asset||rhiMmOwn(seen,asset)&&!rhiMmWholeSame(seen[asset],shared)){
        d.doc=copy;d.deviceCatalog=null;d.canonicalWire=false;return;
      }
      seen[asset]=shared;
      const label=catalog[asset]?.device_label||device.name;
      catalog[asset]={...shared,...(label?{device_label:label}:{})};
    }
  }
  // Validate reference shape before replacing the existing editable view.
  for(const room of roomRows)for(const device of Object.values(room.devices||{})){
    const asset=rhiMmAssetId(device);
    if(!asset||!rhiMmOwn(catalog,asset)||!catalog[asset]||typeof catalog[asset]!=='object')
      throw Error('Invalid native Device reference');
  }
  d.deviceCatalog=catalog;d.canonicalWire=!!d.deviceContract&&!d.localScope;
  delete copy.device_catalog;
  for(const room of roomRows)for(const [key,device] of Object.entries(room.devices||{}))
    room.devices[key]=rhiMmWholeLink(d,rhiMmAssetId(device),device);
  d.doc=copy;
}
function rhiMmWholeDocument(d,canonical=d.canonicalWire){
  if(!canonical||!d.deviceCatalog)return d.doc;
  const rooms=Object.fromEntries(Object.entries(d.doc.rooms).map(([roomId,room])=>[roomId,{
    ...room,devices:Object.fromEntries(Object.entries(room.devices||{}).map(([key,device])=>[key,{
      asset_ref:rhiMmAssetId(device),...rhiMmWholeLocalFields(d,device)}]))}]));
  return {...d.doc,rooms,device_catalog:d.deviceCatalog};
}
function rhiMmWholeWireText(d){return d.rawDraft??JSON.stringify(rhiMmWholeDocument(d),null,2);}
function rhiMmWholeSnapshot(d){return JSON.parse(JSON.stringify(rhiMmWholeDocument(d,!!d.deviceCatalog)));}
function rhiMmPcApplicationIds(device){
  if(device?.windows_native)return [...(device.windows_native.applications||[])];
  const io=device?.computer_io||{};
  return Object.keys(io).filter(k=>/^launch_[a-z][a-z0-9_]{0,39}$/.test(k)&&io['process_'+k.slice(7)]).map(k=>k.slice(7)).sort();
}
function rhiMmWholeSlug(name){
  return String(name||'').normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_')
    .replace(/^_+|_+$/g,'');
}
function rhiMmWholeEditDevice(device,mutate){mutate(device);}
// Deliberate re-approval of a currently registered exact source; no new
// scanner, store, writer or physical command outside the native Options Flow.
function rhiMmWholeRepairable(d){
  const rows=[];
  for(const [roomId,room] of Object.entries(d.doc.rooms||{})){
    for(const [key,device] of Object.entries(room.devices||{})){
      if(device.control_approved===false)continue;
      const candidates=d.sources.filter(src=>src.entity===device.entity&&
        src.concept===device.foundation_concept&&!src.review_reason&&
        src.entity_registry_id&&src.config_entry_id&&src.provider&&src.candidate);
      if(candidates.length!==1)continue;
      const src=candidates[0];
      if((device.foundation_entity_registry_id&&device.foundation_entity_registry_id!==src.entity_registry_id)||
         (device.foundation_config_entry_id&&device.foundation_config_entry_id!==src.config_entry_id)||
         (device.foundation_device_registry_id!=null&&device.foundation_device_registry_id!==src.native_device_id)||
         (device.foundation_provider&&device.foundation_provider!==src.provider))continue;
      const metadata={foundation_candidate_id:src.candidate,
        foundation_entity_registry_id:src.entity_registry_id,
        foundation_config_entry_id:src.config_entry_id,
        foundation_device_registry_id:src.native_device_id??null,
        foundation_provider:src.provider,control_approved:true};
      if(Object.entries(metadata).some(([name,value])=>device[name]!==value))
        rows.push({roomId,key,metadata});
    }
  }
  return rows;
}
// Presentation matching is not command authorization. Preserve the saved
// endpoint/asset identity independently of a changed Foundation concept.
function rhiMmWholeSharedRole(d,role){
  const local=rhiMmWholeLocalFields(d,role);
  if(!d.deviceCatalog){
    // Legacy conflict repair remains local; do not silently pick one of
    // several incompatible room records.
    const rows=Object.values(d.doc.rooms).flatMap(r=>Object.values(r.devices||{})).filter(x=>x.entity===role.entity);
    if(rows.length&&!rows.every(x=>rhiMmWholeSame(rhiMmWholeSharedFields(d,x),rhiMmWholeSharedFields(d,rows[0]))))return null;
    return rows.length?{...JSON.parse(JSON.stringify(rhiMmWholeSharedFields(d,rows[0]))),...local}:JSON.parse(JSON.stringify(role));
  }
  const existing=Object.entries(d.deviceCatalog).filter(([,x])=>x.entity===role.entity);
  if(existing.length>1)return null;
  const asset=existing[0]?.[0]||rhiMmAssetId(role);
  if(!asset)return null;
  if(existing.length&&existing[0][1].foundation_concept!==role.foundation_concept)return null;
  if(!existing.length&&rhiMmOwn(d.deviceCatalog,asset))return null;
  if(!existing.length)d.deviceCatalog[asset]={...rhiMmWholeSharedFields(d,role),...(role.name?{device_label:role.name}:{})};
  return rhiMmWholeLink(d,asset,local);
}
function rhiMmWholeAssetMatches(asset,device){
  if(!asset||!device)return false;
  return !!((device.asset_id&&device.asset_id===asset.asset_id)||
    (device.physical_id&&device.physical_id===asset.asset_id)||
    (asset.candidates||[]).some(c=>c.entity_id===device.entity||
      (device.foundation_entity_registry_id&&
       device.foundation_entity_registry_id===c.entity_registry_id)));
}
function rhiMmWholeAssetBindings(room,asset){
  return Object.entries(room?.devices||{}).filter(([,device])=>rhiMmWholeAssetMatches(asset,device));
}
function rhiMmWholeVerifiedMacs(d,device){
  // Native Device Registry MAC evidence is read-only before Review/Save.
  // Command rights remain enforced by the backend and must not follow discovery.
  const matches=d.sources.filter(s=>s.entity===device?.entity&&
    s.concept===device?.foundation_concept&&
    s.candidate===device?.foundation_candidate_id&&
    !s.review_reason&&s.entity_registry_id&&s.config_entry_id&&s.provider);
  return matches.length===1?matches[0].verified_macs||[]:[];
}
function rhiMmWholeProposeCapture(d,room,activity=null){
  // Only configured, backend-observed eligible endpoints. Never guess which
  // of several active devices of a role belongs to this activity.
  const type=activity?.activity_type||d.newType;
  const roles=type==='work_on_pc'?['network','display','amplifier']:
    type==='listen_music'?['amplifier','source']:
    ['watch_source','play_game'].includes(type)?['display','amplifier','source']:['display','amplifier'];
  const keys=(d.captureCandidates?.[d.room]||[]).filter(key=>!activity||activity.devices.includes(key));
  return roles.flatMap(role=>{
    const matches=keys.filter(key=>room?.devices?.[key]?.foundation_concept===role);
    return matches.length===1?matches:[];
  });
}
function rhiMmWholeCurrent(d){
  if(d.localScope){
    const [scope,room,id]=d.localScope;
    d.room=room;d.tab=({room:'rooms',device:'devices',activity:'activities'})[scope];
    if(scope==='device')d.device=id;
    if(scope==='activity')d.activity=id;
  }
  if(d.tab==='discovery'&&d.detailAsset&&d.bulkRoom&&d.doc.rooms[d.bulkRoom])d.room=d.bulkRoom;
  const room=d.doc.rooms[d.room];
  if(room){
    if(!Object.prototype.hasOwnProperty.call(room.devices||{},d.device))
      d.device=Object.keys(room.devices||{})[0]||'';
    if(!Object.prototype.hasOwnProperty.call(room.activities||{},d.activity))
      d.activity=Object.keys(room.activities||{})[0]||'';
  }
  // Never carry an update operation silently into another room or a removed activity.
  if(d.activityCreateMode==='update'&&((d.captureRoom!==undefined&&d.captureRoom!==d.room)||!room?.activities?.[d.activity]))d.activityCreateMode='capture';
  const captureActivity=d.activityCreateMode==='update'?room?.activities?.[d.activity]:null;
  const captureType=captureActivity?.activity_type||d.newType;
  const captureTarget=captureActivity?d.activity:'';
  if(d.captureRoom!==d.room||d.captureType!==captureType||d.captureTarget!==captureTarget){
    d.captureRoom=d.room;d.captureType=captureType;d.captureTarget=captureTarget;
    d.captureDevices=rhiMmWholeProposeCapture(d,room,captureActivity);
  }
  if(d.tab==='discovery'&&d.detailAsset){
    const asset=d.logicalDevices.find(x=>x.asset_id===d.detailAsset);
    const matches=rhiMmWholeAssetBindings(d.doc.rooms[d.bulkRoom],asset);
    d.device=matches.length===1?matches[0][0]:'';
  }
  const ownerMode=d.tab==='devices'&&!d.localScope&&d.deviceContract&&d.deviceCatalog&&(!d.roomDeviceEditor||!room?.devices?.[d.device]);
  if(!ownerMode&&d.tab==='devices'&&d.deviceCatalog&&room?.devices?.[d.device])
    d.deviceDetail=rhiMmAssetId(room.devices[d.device]);
  if(ownerMode&&!d.deviceCatalog[d.deviceDetail])d.deviceDetail=Object.keys(d.deviceCatalog)[0]||'';
  return {room,device:ownerMode?d.deviceCatalog[d.deviceDetail]:room?.devices?.[d.device],activity:room?.activities?.[d.activity],ownerMode};
}
function rhiMmWholeText(d){
  if(d.rawDraft!=null)return d.rawDraft;
  if(!d.localScope)return rhiMmWholeWireText(d);
  const [scope,roomId,id]=d.localScope;
  const {room,device,activity}=rhiMmWholeCurrent(d);
  const object={...(scope==='room'?room:scope==='device'?device:activity)};
  if(scope==='room'){delete object.devices;delete object.activities;}
  return JSON.stringify({scope,room:roomId,id,object},null,2);
}
// Translate only known editor feedback. Unknown native/backend evidence
// stays verbatim and copyable; never translate entity IDs or route values.
function rhiMmWholeLocalMessage(message,t){
  const raw=String(message||'');
  const entries=Object.entries(RHI_MM_TEXT.en).filter(([key])=>key.startsWith('wh_msg_'));
  const exact=entries.find(([,english])=>english===raw);
  if(exact)return t(exact[0]);
  const prefix=entries.find(([,english])=>english.endsWith(': ')&&raw.startsWith(english));
  return prefix?t(prefix[0])+rhiMmWholeLocalMessage(raw.slice(prefix[1].length),t):raw;
}
function rhiMmWholeIssueAsset(d,path){
  // Asset IDs can include provider delimiters and dots. Match exact catalog
  // keys, longest first, rather than parsing them as room slugs.
  return Object.keys(d.deviceCatalog||{}).sort((a,b)=>b.length-a.length)
    .find(id=>path==='devices.'+id||path.startsWith('devices.'+id+'.'));
}
function rhiMmWholeIssues(d){
  const groups=new Map(),general=[];
  const rows=d.validationIssues||[];
  if(!rows.length)return {groups:[],general:d.validationDetail?[d.validationDetail]:[]};
  for(const row of rows){
    const {path,room:roomId,group:kind,key,message,repair}=row;
    const room=d.doc.rooms[roomId];
    if(room&&path){
      const object=kind?room[kind]?.[key]:room;
      const group=groups.get(roomId)||{name:room.name||roomId,items:[]};
      // One repair action per device; retain every distinct backend reason.
      // Activity steps stay individually actionable.
      const duplicate=kind==='devices'?group.items.find(item=>item.deviceKey===key):null;
      if(duplicate){if(!duplicate.reasons.some(reason=>reason.message===message&&reason.repair===repair))duplicate.reasons.push({message,repair});}
      else group.items.push({path,object:object?.name||key||room.name||roomId,message,repair,
        deviceKey:kind==='devices'?key:null,reasons:[{message,repair}]});
      groups.set(roomId,group);continue;
    }
    const asset=path&&rhiMmWholeIssueAsset(d,path);
    if(asset){
      const owner=d.deviceCatalog[asset],groupKey='device:'+asset;
      const group=groups.get(groupKey)||{name:owner.device_label||owner.entity,items:[]};
      group.items.push({path,object:owner.device_label||owner.entity,message,repair});
      groups.set(groupKey,group);continue;
    }
    general.push(path?path+': '+message:message);
  }
  return {groups:[...groups.values()],general};
}
function rhiMmWholeCaptureRequest(d,update=false){
  const {room,activity}=rhiMmWholeCurrent(d);
  const devices=(d.captureDevices||[]).filter(key=>room?.devices?.[key]);
  if(d.localScope||!room||!devices.length||d.rawDraft!=null||d.activityCreateMode==='manual'||update!==(d.activityCreateMode==='update'))return null;
  if(update&&(!activity||devices.some(key=>!activity.devices.includes(key))))return null;
  if(!update&&!d.newActivity.trim())return null;
  return {room:d.room,activity:update?d.activity:'',name:update?(activity.name||d.activity):d.newActivity,
    activity_type:update?(activity.activity_type||'watch_tv'):d.newType,
    devices,include_volume:d.captureVolume===true,include_mute:d.captureMute===true};
}
function rhiMmWholeRender(d,t,escape,remediation='',wakeEvidence=()=>null,expanded=new Set()){
  const e=escape;
  const count=(n,kind)=>n+' '+e(t('wh_count_'+(n===1?kind:kind==='activity'?'activities':kind+'s')));
  if(!d)return `<p role='alert'>${e(t('wh_unreadable'))}</p>`;
  const local=!!d.localScope;
  const specialist=(id,label)=>local?'':`<button type='button' data-wh-action='specialist' data-wh-id='${id}'>${escape(label)}</button>`;
  const deviceAction=(action,label,asset='')=>local||!d.deviceContract?.actions?.includes(action)?'':
    `<button type='button' data-wh-action='device_option' data-wh-id='${e(action)}' data-wh-asset='${e(asset)}'>${e(label)}</button>`;
  const deviceFirst=!local&&d.deviceCatalog!=null&&!!d.deviceContract;
  const entry=(id,label,active,action,subtitle='')=>`<button type='button' data-wh-action='${action}'
    data-wh-id='${e(id)}' aria-pressed='${active}'>${subtitle?`<span>${e(label)}</span><small>${e(subtitle)}</small>`:e(label)}</button>`;
  const field=(key,value,kind='text',extra='')=>{
    const props=`data-wh-field='${e(key)}' ${extra}`;
    return kind==='checkbox'?`<input type='checkbox' ${props} ${value===true?'checked':''}>`:
      `<input type='${kind}' ${props} value='${e(value??'')}'/>`;
  };
  const select=(key,value,items,extra='')=>`<select data-wh-field='${e(key)}' ${extra}>`+
    items.map(([id,label])=>`<option value='${e(id)}' ${value===id?'selected':''}>${e(label)}</option>`).join('')+
    '</select>';
  const sections=[
    ['discovery',t('wh_discovered'),'mdi:devices'],
    ['rooms',t('rooms'),'mdi:floor-plan'],
    ['devices',t('devices'),'mdi:television'],
    ['activities',t('activities'),'mdi:play-box-multiple-outline']
  ];
  // The main product tabs already select Discovery vs Settings. Only Settings
  // needs the Rooms/Devices/Activities *object categories* as local navigation.
  // No second competing Discovery tab in the whole-home editor.
  const localSections=local||d.workspace==='discovery'?[]:
    d.workspace==='settings'?sections.filter(x=>x[0]!=='discovery'):sections;
  const rooms=Object.entries(d.doc.rooms);
  const {room,device,activity,ownerMode}=rhiMmWholeCurrent(d);
  const floorRooms=new Map();
  for(const [id,r] of rooms){
    const floorId=d.areaFloors[r.area_id]||'__unassigned__';
    if(!floorRooms.has(floorId))floorRooms.set(floorId,[]);
    floorRooms.get(floorId).push([id,r]);
  }
  const roomButtons=[...floorRooms].map(([floorId,items])=>
    `<div class='mm-wh-floor-group'><strong>${e(d.floors[floorId]||t('wh_floor_missing'))} · ${count(items.length,'room')}</strong>
      <div class='mm-wh-list'>${items.map(([id,r])=>entry(id,r.name||id,id===d.room,'select_room')).join('')}</div>
    </div>`).join('');
  const associatedTrackers=new Set(d.sources.filter(s=>s.concept!=='network'&&s.provider!=='hass_agent').flatMap(s=>(s.network_observations||[]).map(x=>x.candidate_id)));
  const configuredOwners=d.deviceCatalog?Object.values(d.deviceCatalog):Object.values(d.doc.rooms||{}).flatMap(r=>Object.values(r.devices||{}));
  const boundCompanions=new Set(configuredOwners.map(x=>x.computer_agent?.entity).filter(Boolean));
  const sourceRows=d.sources.map((s,i)=>[String(i),`${s.label} · ${s.logical_type||s.concept} · ${s.provider}${s.approved?'':' · '+ t('wh_pending_approval')}${s.review_reason?' · '+t('wh_needs_review')+': '+s.review_reason:''}${s.available?'':' · '+t('unavailable')}`]).filter(([index])=>!boundCompanions.has(d.sources[Number(index)].entity)&&(d.sources[Number(index)].concept!=='network'||!associatedTrackers.has(d.sources[Number(index)].candidate)));
  const deviceRows=Object.entries(room?.devices||{});
  const activityRows=Object.entries(room?.activities||{});
  const roomAreas=Object.entries(room?.room_areas||{});
  const roomAreaChoices=[['',t('wh_whole_room')],...roomAreas.map(([id,area])=>[id,area.name])];
  const currentDevice=d.device&&room?.devices?.[d.device]?d.device:'';
  const currentActivity=d.activity&&room?.activities?.[d.activity]?d.activity:activityRows[0]?.[0]||'';
  const selectedDevice=ownerMode?device:room?.devices?.[currentDevice];
  const selectedActivity=room?.activities?.[currentActivity];
  const currentWake=selectedDevice?.power_on?.action==='wake_on_lan.send_magic_packet'
    ?selectedDevice.power_on.data||{}:null;
  const verifiedMacs=rhiMmWholeVerifiedMacs(d,selectedDevice);
  const selectedAsset=ownerMode?d.deviceDetail:selectedDevice?rhiMmAssetId(selectedDevice):'';
  const savedWolTest=d.savedWolTests?.[selectedAsset];
  const canTestWake=!d.dirty&&d.rawDraft==null&&currentWake&&selectedDevice.wol_enabled!==false&&selectedDevice.power_mode!=='passive'&&/^button\.[a-z0-9_]+$/.test(savedWolTest||'');
  const wake=canTestWake?wakeEvidence(savedWolTest):null;
  const wakeResult=wake&&['not_tested','submitted','native_observed','native_already_ready'].includes(wake.result)?wake.result:'not_tested';
  const agentChoices=d.sources.filter(s=>s.provider==='hass_agent'&&s.concept==='source'&&s.entity.startsWith('media_player.')&&!s.review_reason&&s.candidate&&s.entity_registry_id&&s.config_entry_id&&s.native_device_id);
  const agentCurrent=selectedDevice?.computer_agent?.foundation_candidate_id||'';
  const sameNativeCandidates=d.sources.filter(s=>s.entity===selectedDevice?.entity&&
    s.concept===selectedDevice?.foundation_concept);
  const unresolvedDevice=!!selectedDevice&&(String(selectedDevice.entity||'').startsWith('REPLACE_WITH_')||!sameNativeCandidates.length);
  const resolveChoices=d.sources.map((source,index)=>[String(index),source]).filter(([,source])=>
    source.concept===selectedDevice?.foundation_concept&&!source.review_reason&&
    source.entity_registry_id&&source.config_entry_id&&source.candidate&&
    (selectedDevice?.foundation_concept==='network'?source.entity.startsWith('device_tracker.'):selectedDevice?.entity?.startsWith('remote.')?source.entity.startsWith('remote.'):source.entity.startsWith('media_player.')));
  const currentCandidate=selectedDevice?.foundation_candidate_id||'';
  const bindingCurrent=sameNativeCandidates.some(s=>s.candidate===currentCandidate&&
    (!selectedDevice?.foundation_entity_registry_id||selectedDevice.foundation_entity_registry_id===s.entity_registry_id)&&
    (!selectedDevice?.foundation_config_entry_id||selectedDevice.foundation_config_entry_id===s.config_entry_id)&&
    (!selectedDevice?.foundation_device_registry_id||selectedDevice.foundation_device_registry_id===s.native_device_id)&&
    (!selectedDevice?.foundation_provider||selectedDevice.foundation_provider===s.provider)&&!s.review_reason);
  const nativeBindingChoices=[
    ...(!bindingCurrent&&selectedDevice?[[currentCandidate,(currentCandidate||selectedDevice.entity||t('wh_compatible_native'))+' · '+t('wh_no_longer_selected')]]:[]),
    ...sameNativeCandidates.map(s=>[s.candidate,s.label+' · '+s.provider])
  ];
  const allDiscovered=(d.logicalDevices||[]).map(asset=>{
    const linkedRoomIds=rooms.filter(([,r])=>rhiMmWholeAssetBindings(r,asset).length).map(([id])=>id);
    const linkedRooms=linkedRoomIds.map(id=>d.doc.rooms[id]?.name||id);
    return {...asset,linkedRoomIds,linkedRooms};
  });
  const discovered=allDiscovered.filter(asset=>{
    if(d.catalogType!=='all'&&asset.logical_type!==d.catalogType)return false;
    if(d.catalogFilter==='unassigned'&&asset.linkedRooms.length)return false;
    if(d.catalogFilter==='in_room'&&!asset.linkedRoomIds.includes(d.bulkRoom))return false;
    if(d.catalogFilter==='shared'&&asset.linkedRoomIds.length<2)return false;
    if(d.catalogFilter==='classified'&&asset.classification_status!=='classified')return false;
    if(d.catalogFilter==='review'&&!asset.needs_review)return false;
    const q=(d.catalogQuery||'').trim().toLowerCase();
    return !q||[asset.name,asset.logical_type,asset.model,
      ...(asset.candidates||[]).map(x=>x.entity_id),
      ...(asset.source_entities||[]).map(x=>x.entity_id)].join(' ').toLowerCase().includes(q);
  });
  const membershipSettings=member=>`<label>${e(t('wh_display_name'))}${field('device_name',member.name||'')}</label>
    <label>${e(t('wh_role'))}${select('device_role',member.role||'player',member.foundation_concept==='network'?[['computer',t('wh_computer')]]:[['display',t('wh_tv_display')],['receiver',t('wh_receiver_zone')],['player',t('role_player')],['remote',t('wh_remote_hub')]])}</label>
    ${roomAreas.length?`<label>${e(t('wh_room_area_optional'))}${select('device_room_area',member.room_area||'',roomAreaChoices)}</label>`:''}`;
  const deviceSettings=()=>`        <label class='mm-wh-check'>${e(t('wh_enable_controls'))} ${field('device_control_approved',selectedDevice.control_approved===true,'checkbox')}</label>
        <small>${e(t('wh_exact_permissions'))}</small>
        ${unresolvedDevice?`<label>${e(t('device'))}
          ${select('device_resolve','',[['',selectedDevice.entity||t('wh_compatible_native')],...resolveChoices.map(([id,s])=>[id,s.label+' · '+(d.areas[s.area_id]||t('wh_area_not_assigned'))+' · '+s.provider])],"aria-invalid='true' style='border-color:var(--error-color,#db4437)'")}</label>
          <small>${e(t('wh_preserve_role'))}</small>
          ${!resolveChoices.length?`<p class='mm-muted'>${e(t('wh_no_compatible'))}</p>`:''}`:
          `<label>${e(t('device'))}
          ${select('device_candidate',currentCandidate,nativeBindingChoices,(sameNativeCandidates.length?'':'disabled')+(!bindingCurrent?" aria-invalid='true' style='border-color:var(--error-color,#db4437)'":''))}</label>`}
        ${unresolvedDevice?`<p class='mm-room-error'>${e(t('wh_link_missing'))}</p>`:
          !bindingCurrent?`<p class='mm-room-error'>${e(t('wh_link_review'))}</p>`:
          sameNativeCandidates.every(x=>!x.approved)?
          `<p class="mm-room-error">${e(t('wh_approval_pending'))}</p>`:
          sameNativeCandidates.every(x=>!x.available)?`<p class="mm-muted">${e(t('wh_linked_offline'))}</p>`:''}
        <details><summary>${e(t('wh_native_identity'))}</summary><p class='mm-selectable'>${e(selectedDevice.entity||'')} · ${e(ownerMode?d.deviceDetail:currentDevice)}</p>
          <button type='button' data-more-info='${e(selectedDevice.entity||'')}'>${e(t('wh_open_native'))}</button>
          ${(d.sources.find(x=>x.entity===selectedDevice.entity&&
            x.candidate===selectedDevice.foundation_candidate_id)?.related_entities||[])
            .map(x=>`<div><code>${e(x.entity_id)}</code> · ${e(x.provider||x.domain||'native')}
              · ${e(x.availability)} <button type='button' data-more-info='${e(x.entity_id)}'>${e(t('wh_inspect_source'))}</button></div>`).join('')}
        </details>
        <label>${e(t('wh_power_behaviour'))}${select('device_power',selectedDevice.power_mode||'native',
          [['native',t('wh_auto_wol')],['passive',t('wh_passive_observe')]])}</label>
        ${selectedDevice.foundation_concept==='network'?`<p class='mm-muted'>${e(t('wh_network_readiness'))}</p>`:`<label class='mm-wh-check'>${e(t('wh_cec_enabled'))} ${field('device_cec',selectedDevice.hdmi_cec_enabled===true,'checkbox')}</label>`}
        ${(d.sources.find(s=>s.entity===selectedDevice.entity&&s.candidate===selectedDevice.foundation_candidate_id)?.network_observations||[]).map(observation=>`<small>${e(observation.entity_id)} · ${e(observation.state)}</small>`).join('')}
        ${selectedDevice.foundation_concept==='network'?`<label class='mm-wh-check'>${e(t('wh_windows_native'))} ${field('device_windows_enable',!!selectedDevice.windows_native,'checkbox')}</label>
          ${selectedDevice.windows_native?`<section class='mm-wh-edit-section'><h4>${e(t('wh_windows_native'))}</h4>
          <small>${e(t('wh_windows_help'))}</small>
          <label>${e(t('wh_network_address'))}${select('device_windows:host',selectedDevice.windows_native.host||'',[
            ['',t('wh_choose_source')],...Array.from(new Set([...(d.sources.find(s=>s.entity===selectedDevice.entity&&s.candidate===selectedDevice.foundation_candidate_id)?.network_ipv4_choices||[]),...(selectedDevice.windows_native.host?[selectedDevice.windows_native.host]:[])])).map(ip=>[ip,ip])])}</label>
          ${['computer_name','endpoint','credential_ref','ca_file'].map(k=>`<label>${e(t('wh_windows_'+k))}${field('device_windows:'+k,selectedDevice.windows_native[k]||'')}</label>`).join('')}
          <label>${e(t('wh_windows_apps'))}${field('device_windows:applications',(selectedDevice.windows_native.applications||[]).join(','))}</label>
          <small>${e(t('wh_windows_secret_help'))}</small></section>`:''}` : ''}
        ${selectedDevice.foundation_concept==='network'&&!selectedDevice.windows_native?`<label>${e(t('wh_computer_agent'))}${select('device_computer_agent',agentCurrent,[['',t('wh_no_agent')],...(!agentChoices.some(s=>s.candidate===agentCurrent)&&agentCurrent?[[agentCurrent,selectedDevice.computer_agent.entity+' · '+t('wh_no_longer_selected')]]:[]),...agentChoices.map(s=>[s.candidate,s.label+' · '+s.entity])])}</label><small>${e(t('wh_agent_help'))}</small>`:''}
        ${selectedDevice.foundation_concept==='network'&&!selectedDevice.windows_native?['shutdown','restart','launch','session','process',...Array.from(new Set([...Object.keys(selectedDevice.computer_io||{}).filter(k=>/^(launch|process)_[a-z][a-z0-9_]{0,39}$/.test(k)).map(k=>k.slice(k.indexOf('_')+1)),...(/^[a-z][a-z0-9_]{0,39}$/.test(d.newPcApplication)?[d.newPcApplication]:[])])).sort().flatMap(id=>['launch_'+id,'process_'+id])].map(role=>{
          const current=selectedDevice.computer_io?.[role];
          const sensorRole=['session','process'].includes(role)||role.startsWith('process_');
          const choices=(d.computerIO||[]).filter(s=>sensorRole?s.entity.startsWith('sensor.'):s.entity.startsWith('button.')||s.entity.startsWith('switch.'));
          const label=/^(launch|process)_/.test(role)?t('wh_pc_'+role.split('_')[0])+' · '+role.slice(role.indexOf('_')+1):t('wh_pc_'+role);
          return `<label>${e(label)}${select('device_computer_io:'+role,current?.foundation_candidate_id||'',[['',t('wh_no_agent')],...(!choices.some(s=>s.candidate===current?.foundation_candidate_id)&&current?[[current.foundation_candidate_id,current.entity+' · '+t('wh_no_longer_selected')]]:[]),...choices.map(s=>[s.candidate,s.label+' · '+s.entity])])}</label>`;
        }).join('')+`<section class='mm-wh-edit-section'><h4>${e(t('wh_pc_keys'))}</h4><small>${e(t('wh_pc_keys_help'))}</small>${(d.deviceContract?.pc_keys||RHI_MM_PC_KEYS).map(key=>{
          const role='key_'+key.toLowerCase(),current=selectedDevice.computer_io?.[role];
          const choices=(d.computerIO||[]).filter(s=>s.entity.startsWith('button.'));
          return `<label>${e(key)}${select('device_computer_io:'+role,current?.foundation_candidate_id||'',[['',t('wh_no_agent')],...(!choices.some(s=>s.candidate===current?.foundation_candidate_id)&&current?[[current.foundation_candidate_id,current.entity+' · '+t('wh_no_longer_selected')]]:[]),...choices.map(s=>[s.candidate,s.label+' · '+s.entity])])}</label>`;
        }).join('')}</section><label>${e(t('wh_pc_application_id'))}${field('new_pc_application',d.newPcApplication||'')}</label><small>${e(t('wh_pc_application_help'))}</small><small>${e(t('wh_pc_io_help'))}</small>`:''}
        <label>${e(t('wh_after_power'))}${field('device_delay',selectedDevice.post_power_on_delay_ms??0,'number','min="0" max="30000" step="1"')}</label>
        <section class='mm-wh-device-wol mm-wh-edit-section'>
          <h4>${e(t('wh_wol_optional'))}</h4>
          <label>${e(t('wh_power_method'))}${select('device_wol_mode',currentWake&&selectedDevice.wol_enabled!==false?'directed':'native',
            [['native',t('wh_native_no_wol')],['directed',t('wh_wol_lan')]])}</label>
          <label>${e(t('wh_mac_verified'))} ${select('device_wol_mac',
            currentWake?.mac||'',[['',t('wh_choose_mac')],...verifiedMacs.map(mac=>[mac,mac])])}</label>
          ${currentWake?`<label>${e(t('wh_ipv4_optional'))}
            ${field('device_wol_ip',currentWake.broadcast_address||'')}</label>
            ${(d.sources.find(s=>s.entity===selectedDevice.entity&&s.candidate===selectedDevice.foundation_candidate_id)?.network_ipv4_choices||[]).map(ip=>`<small>${e(t('wh_network_address'))}: ${e(ip)}</small>`).join('')}
            <label>${e(t('wh_port'))} ${field('device_wol_port',currentWake.broadcast_port??9,'number','min="1" max="65535" step="1"')}</label>`:''}
          ${currentWake&&!local?`<button type='button' data-wh-action='clear_wol'>${e(t('wh_clear_wol'))}</button>`:''}
          ${!local&&canTestWake?`<button type='button' data-wh-action='test_saved_wol' data-wh-id='${e(selectedAsset)}' ${wake?.available&&!wake.busy?'':'disabled'}>${e(t('wh_test_saved_wol'))}</button>
            <div role='status'>${wake?.error?`<p role='alert'>${e(wake.error)}</p>`:`<small>${e(t(wake?.busy?'wh_wol_testing':wake?.awaiting?'wh_wol_awaiting':'wh_wol_result_'+wakeResult))}</small>
              ${wake?.at&&!wake.busy&&!wake.awaiting?`<small>${e(wake.at)} · ${e(wake.before||'—')} → ${e(wake.after||'—')} · ${e(wake.quality||'—')}</small>`:''}`}
              ${wake&&!wake.available?`<small>${e(t('wh_wol_test_unavailable'))}</small>`:''}</div>`:
            !local&&currentWake&&selectedDevice.wol_enabled!==false?`<small>${e(t(d.dirty?'wh_save_wol_first':'wh_wol_test_unavailable'))}</small>`:''}
          <small>${e(t('wh_verified_macs'))}: ${e(verifiedMacs.join(', ')||t('wh_no_mac'))}.
            ${e(t('wh_wol_help'))}</small>
          ${selectedDevice.power_mode==='passive'?
            `<small>${e(t('wh_passive_wol'))}</small>`:''}
        </section>
        <small>${e(t('wh_separate_cec_wol'))}</small>
`;
  let content='';
  if(d.tab==='discovery'){
    const currentAsset=discovered.find(x=>x.asset_id===d.detailAsset)||
      (d.logicalDevices||[]).find(x=>x.asset_id===d.detailAsset);
    const bindings=rhiMmWholeAssetBindings(d.doc.rooms[d.bulkRoom],currentAsset);
    const assigned=bindings.length===1?bindings[0]:null;
    const currentBinding=assigned?.[1];
    const connected=d.sources.find(x=>x.entity===currentBinding?.entity&&x.candidate===currentBinding?.foundation_candidate_id);
    const assets=discovered;
    const repairs=rhiMmWholeRepairable(d);
    const selectedRepair=repairs.find(x=>x.roomId===d.bulkRoom&&x.key===assigned?.[0]);
    const types=[...new Set((d.logicalDevices||[]).map(x=>x.logical_type).filter(Boolean))].sort();
    content=`<div class='mm-wh-grid mm-wh-discovery'><section class='mm-wh-panel'>
      <div class='mm-wh-heading'><div><h4>${e(t('wh_discovery_heading'))}</h4>
        <p>${e(t('wh_found'))} ${allDiscovered.length} ${e(t('wh_supported_devices'))} · ${allDiscovered.filter(x=>!x.linkedRoomIds.length).length} ${e(t('wh_unassigned_draft'))}</p></div>
        <div class='mm-wh-step-actions'>
          ${deviceFirst?deviceAction('device_add',t('wh_add_device_native')):''}
          ${specialist('dell_add',t('wh_add_display'))}
          <button type='button' data-wh-action='repair_bindings'
            ${repairs.length?'':'disabled'}>${e(t('review'))} ${repairs.length} ${e(t(repairs.length===1?'wh_saved_link':'wh_saved_links'))}</button>
          <button type='button' data-wh-action='apply_proposals'
            ${Object.keys(d.proposedRooms||{}).length?'':'disabled'}>${e(t('wh_review_setup'))} (${count(Object.keys(d.proposedRooms||{}).length,'room')})</button>
        </div></div>
        ${repairs.length?`<p class="mm-muted">${e(t('wh_review_links'))}</p>`:''}
        ${!Object.keys(d.proposedRooms||{}).length?`<p role='status' class='mm-muted'>${e(t('wh_no_proposals'))}</p>
          <button type='button' data-nav='settings'>${e(t('wh_open_settings'))}</button>`:''}
      <div class='mm-wh-searchfilters'>
        <label>${e(t('wh_search'))} ${field('catalog_query',d.catalogQuery)}</label>
        <label>${e(t('wh_type'))} ${select('catalog_type',d.catalogType,[['all',t('wh_all_types')],...types.map(x=>[x,x.replaceAll('_',' ')])])}</label>
        <label>${e(t('wh_status'))} ${select('catalog_filter',d.catalogFilter,
          [['all',t('wh_all_supported')],['unassigned',t('wh_unassigned')],['in_room',t('wh_assigned_room')],['shared',t('wh_shared_rooms')],['classified',t('wh_classified')],['review',t('wh_needs_review')]])}</label>
      </div>
      <small>${e(t('wh_one_device'))}</small>
      <div class='mm-wh-tablewrap'><table class='mm-wh-table'>
        <thead><tr><th>${e(t('wh_pick'))}</th><th>${e(t('wh_discovered_device'))}</th><th>${e(t('wh_type'))}</th><th>${e(t('wh_status'))}</th><th>${e(t('wh_assigned_rooms'))}</th><th>${e(t('wh_action'))}</th></tr></thead>
        <tbody>${assets.map(asset=>{
          const primary=(asset.candidates||[]).find(x=>x.entity_id.startsWith('media_player.'))||asset.candidates?.[0];
          const availability=primary?.available===true?t('wh_available'):t('wh_temporarily_unavailable');
          const binding=asset.linkedRooms.length?t('wh_configured'):t('wh_not_assigned');
          const approval=asset.approved_candidates>0?t('wh_approved'):t('wh_review_permission');
          const reason=(asset.review_reasons||[]).join(', ');
          const chosen=d.selectedAssets.includes(asset.asset_id);
          return `<tr ${d.detailAsset===asset.asset_id?"class='mm-wh-rowactive'":''}>
            <td>${field('catalog_selected:'+asset.asset_id,chosen,'checkbox')}</td>
            <td><button type='button' data-wh-action='catalog_detail' data-wh-id='${e(asset.asset_id)}'>
              <strong>${e(asset.name||asset.model||primary?.entity_id||t('wh_unknown_device'))}</strong></button>
              <small>${e(asset.model||asset.manufacturer||primary?.provider||t('wh_native_device'))}</small></td>
            <td>${e((asset.logical_type||'media_player').replaceAll('_',' '))}</td>
            <td><strong>${e(binding)}</strong><small>${e(availability)}</small><small>${e(reason?t('wh_needs_review')+': '+reason:approval)}</small></td>
            <td>${e(asset.linkedRooms.join(', ')||t('wh_not_assigned'))}</td>
            <td><button type='button' data-wh-action='assign_catalog' data-wh-id='${e(asset.asset_id)}'
              ${d.doc.rooms[d.bulkRoom]?'':'disabled'}>${asset.linkedRoomIds.includes(d.bulkRoom)?t('settings_edit_step'):t('wh_assign')}</button></td>
          </tr>`;
        }).join('')}</tbody></table></div>
      ${!assets.length?`<p>${e(t('wh_no_candidates'))}</p>`:''}
      <div class='mm-wh-bulk'>
        <strong>${d.selectedAssets.length} ${e(t('wh_selected'))}</strong>
        <button type='button' data-wh-action='bulk_assign'
          ${!d.selectedAssets.length||!d.doc.rooms[d.bulkRoom]?'disabled':''}>${e(t('wh_assign_selected'))}</button>
        <button type='button' data-wh-action='bulk_remove'
          ${!d.selectedAssets.length||!d.doc.rooms[d.bulkRoom]?'disabled':''}>${e(t('wh_unassign_selected'))}</button>
        <button type='button' data-wh-action='clear_selected'
          ${d.selectedAssets.length?'':'disabled'}>${e(t('wh_clear_selection'))}</button>
      </div>
      ${(d.proposalExceptions||[]).length?`<details><summary>${d.proposalExceptions.length} ${e(t('wh_routes_review'))}</summary>
        ${d.proposalExceptions.map(x=>`<div>${e(x)}</div>`).join('')}</details>`:''}
    </section><section class='mm-wh-panel mm-wh-detail'>
      <h4>${e(currentAsset?.name||currentAsset?.model||t('wh_select_discovered'))}</h4>
      ${currentAsset?`<p>${e(t('wh_type'))}: ${e(currentAsset.logical_type||'Unknown')} ·
        ${e(currentAsset.linkedRooms?.join(', ')||t('wh_unassigned'))}</p>
        ${d.doc.rooms[d.bulkRoom]?`<small>${e(t('wh_native_ha_area'))}:
          ${e(d.areas[d.doc.rooms[d.bulkRoom].area_id]||t('wh_not_assigned'))} · ${e(t('wh_floor'))}:
          ${e(d.floors[d.areaFloors[d.doc.rooms[d.bulkRoom].area_id]]||t('not_published'))}</small>`:''}
        ${bindings.length>1?`<p class='mm-room-error' role='alert'>${e(t('wh_ambiguous_binding'))}</p>`:currentBinding?`
          <p role='status' class='mm-muted'>${e(t('wh_native_control'))}: ${e(currentBinding.control_approved===true?t('wh_exact_source'):t('wh_not_yet_approved'))} · ${e(connected?.review_reason||(!connected?t('wh_candidate_missing'):t('wh_registry_review')))}</p>
          ${currentAsset.linkedRoomIds?.length>1&&['television','display'].includes(currentAsset.logical_type)?`<p class='mm-room-error'>${e(t('wh_display_multiple'))}</p>`:''}
          ${selectedRepair?`<button type='button' data-wh-action='repair_binding'
            data-wh-id='${e(selectedRepair.roomId+':'+selectedRepair.key)}'>
            ${e(t('wh_review_one_link'))}</button>`:''}
          ${assigned[0]===currentDevice?`${membershipSettings(currentBinding)}
          ${deviceSettings()}`:''}
        `:`<p>${e(t('wh_assign_to_configure'))}</p>
        <button type='button' data-wh-action='assign_catalog' data-wh-id='${e(currentAsset.asset_id)}'
          ${!d.doc.rooms[d.bulkRoom]?'disabled':''}>${e(t('wh_assign_room'))}</button>`}
      ${currentBinding?`<button type='button' class='danger' data-wh-action='remove_catalog'
        data-wh-id='${e(currentAsset.asset_id)}'>${e(t('wh_unassign_room'))}</button>`:''}
      `:`<p>${e(t('wh_pick_detail'))}</p>`}
    </section></div>`;
  }else if(d.tab==='rooms'){
    content=`<div class='mm-wh-grid'><section class='mm-wh-panel' ${local?"style='display:none'":''}>
      <h4>${e(t('rooms'))} · ${rooms.length}</h4>
      ${roomButtons||`<p>${e(t('wh_no_rooms'))}</p>`}
      <section class='mm-wh-add-room mm-wh-edit-section'>
        <h4>${e(t('setup_add_room'))}</h4>
        <label>${e(t('wh_name'))}${field('new_room',d.newRoom)}</label>
        <label>${e(t('wh_native_ha_area'))}${select('new_area',d.newArea,
          [['',t('wh_unassigned')],...Object.entries(d.areas)])}</label>
        <button type='button' data-wh-action='add_room'>${e(t('setup_add_room'))}</button>
        <a class='mm-wh-native-link' href='/config/areas/dashboard'>${e(t('wh_manage_areas'))}</a>
        <small>${e(t('wh_ha_locations'))}</small>
      </section>
    </section><section class='mm-wh-panel'>
      <h4>${e(room?.name||t('wh_choose_room'))} ${room?`<small>${count(Object.keys(room.devices||{}).length,'device')} · ${count(Object.keys(room.activities||{}).length,'activity')}</small>`:''}</h4>
      ${room?`<label>${e(t('wh_room_name'))}${field('room_name',room.name)}</label>
        <label>${e(t('wh_native_home_area'))}${select('room_area',room.area_id||'',
          [['',t('wh_no_native_area')],...Object.entries(d.areas),...(room.area_id&&!d.areas[room.area_id]?[[room.area_id,room.area_id+' · '+t('wh_not_in_list')]]:[])],room.area_id&&!d.areas[room.area_id]?"aria-invalid='true' style='border-color:var(--error-color,#db4437)'":'')}</label>
        ${room.area_id&&!d.areas[room.area_id]?`<small class='mm-room-error'>${e(rhiMmWholeLocalMessage('Choose the room in Home Assistant.',t))}</small>`:''}
        <small>${e(t('wh_floor'))}: ${e(d.floors[d.areaFloors[room.area_id]]||t('not_published'))}</small>
        <section class='mm-wh-room-areas mm-wh-edit-section'><h4>${e(t('wh_subdivisions'))}</h4>
          <small>${e(t('wh_subdivision_help'))}</small>
          ${roomAreas.map(([id,area])=>`<div class='mm-wh-area'>
            <label>${e(t('wh_area_name'))} ${field('room_area_name:'+id,area.name)}</label>
            <button type='button' data-wh-action='delete_room_area'
              data-wh-id='${e(id)}'>${e(t('wh_remove'))}</button></div>`).join('')}
          <label>${e(t('wh_new_room_area'))} ${field('new_room_area',d.newRoomArea)}</label>
          <button type='button' data-wh-action='add_room_area'>${e(t('wh_add_room_area'))}</button>
        </section>
        ${!local?`<section class='mm-wh-edit-section'><h4>${e(t('wh_advanced_room'))}</h4><div class='mm-wh-step-actions'>${specialist('harmony_owner',t('setup_harmony_owner'))}${specialist('speech_endpoint',t('wh_announcements'))}${deviceFirst?'':specialist('cec_device',t('wh_cec_policy'))+specialist('tv_wake',t('wh_wake_settings'))}</div></section>`:''}
        ${deviceFirst?`<h4>${e(t('devices'))}</h4>
          ${deviceRows.map(([id,row])=>`<div class='mm-wh-device-line'><span>${e(row.name||id)}</span>
            <button type='button' data-wh-action='edit_membership' data-wh-id='${e(JSON.stringify([d.room,id]))}'>${e(t('wh_room_device_details'))}</button></div>`).join('')}
          <button type='button' data-wh-action='room_memberships'>${e(t('wh_assign_device'))}</button>`:''}
        ${local?'':`<button type='button' class='danger' data-wh-action='delete_room'>${e(t('settings_remove_room'))}</button>`}`:''}
    </section></div>`;
  }else if(d.tab==='devices'&&deviceFirst){
    const catalog=Object.entries(d.deviceCatalog);
    const picked=catalog.find(([id])=>id===d.deviceDetail)||catalog[0];
    if(picked)d.deviceDetail=picked[0];
    const [assetId,saved]=picked||['',null];
    const memberships=saved?rooms.flatMap(([roomId,row])=>Object.entries(row.devices||{})
      .filter(([,dev])=>rhiMmAssetId(dev)===assetId)
      .map(([key,dev])=>({roomId,key,label:row.name||roomId,name:dev.name||key}))):[];
    const localMembership=!ownerMode&&room?.devices?.[currentDevice];
    const native=saved?d.sources.find(s=>s.entity===saved.entity&&s.candidate===saved.foundation_candidate_id):null;
    content=`<div class='mm-wh-grid'><section class='mm-wh-panel'>
      <h4>${e(t('devices'))} · ${catalog.length}</h4>
      <div class='mm-wh-step-actions'>${deviceAction('device_add',t('wh_add_device_native'))}
        ${specialist('dell_add',t('wh_add_display'))}</div>
      <div class='mm-wh-list mm-wh-catalog-list'>${catalog.map(([id,row])=>{
        const linked=rooms.filter(([,r])=>Object.values(r.devices||{}).some(dev=>rhiMmAssetId(dev)===id))
          .map(([roomId,r])=>r.name||roomId);
        const source=d.sources.find(s=>s.entity===row.entity&&s.candidate===row.foundation_candidate_id);
        return entry(id,row.device_label||source?.label||row.entity,id===assetId,'select_asset',linked.join(' · ')||t('wh_not_assigned'));
      }).join('')}</div>
      ${d.roomDeviceEditor&&room?`<h4>${e(room.name)} · ${e(t('wh_assign_supported'))}</h4>
        <label>${e(t('wh_foundation_source'))}${select('new_source',d.newSource,[['',t('wh_choose_discovered_source')],...sourceRows])}</label>
        <button type='button' data-wh-action='add_device' ${d.newSource===''?'disabled':''}>${e(t('wh_assign_device'))}</button>`:''}
      ${!catalog.length?`<p>${e(t('wh_device_catalog_empty'))}</p>`:''}
      ${Object.keys(d.doc.dell_displays||{}).length?`<h4>${e(t('wh_dell_registrations'))}</h4>
        <p>${Object.values(d.doc.dell_displays).map(x=>e(x.name)).join(', ')}</p>
        ${specialist('dell_edit',t('wh_rename_display'))}${specialist('dell_remove',t('wh_remove_display'))}`:''}
      </section><section class='mm-wh-panel'>
      <h4>${e(saved?.device_label||native?.label||saved?.entity||t('wh_select_device'))}</h4>
      ${saved?`<p>${e(native?.available?t('wh_available'):t('wh_temporarily_unavailable'))}</p>
        <label>${e(t('wh_display_name'))}${field('device_label',saved.device_label||saved.entity)}</label>
        ${deviceSettings()}
        <div class='mm-wh-step-actions'>${deviceAction('device_assign',t('wh_assign_room'),assetId)}</div>
        <h4>${e(t('rooms'))}</h4>
        ${memberships.length?memberships.map(link=>`<div class='mm-wh-step-actions'><span>${e(link.label)} · ${e(link.name)}</span>
          <button type='button' data-wh-action='edit_membership' data-wh-id='${e(JSON.stringify([link.roomId,link.key]))}' aria-pressed='${!!localMembership&&link.roomId===d.room&&link.key===currentDevice}'>${e(t('wh_room_device_details'))}</button></div>`).join(''):`<p>${e(t('wh_not_assigned'))}</p>`}
        ${localMembership?`<div class='mm-wh-area'><h4>${e(room.name)}</h4>
          ${membershipSettings(localMembership)}
          <button type='button' class='danger' data-wh-action='delete_device'>${e(t('wh_unassign_room'))}</button></div>`:''}
        <div class='mm-wh-step-actions'>${memberships.length?deviceAction('device_unassign',t('wh_unassign_room'),assetId):deviceAction('device_remove',t('wh_remove_device'),assetId)}
          ${deviceAction('device_edit',t('expert_local_text'),assetId)}</div>
        ${saved.foundation_concept==='network'?`<small>${e(t('wh_network_readiness'))}</small>`:''}
      `:''}</section></div>`;
  }else if(d.tab==='devices'){
    content=`<div class='mm-wh-grid'><section class='mm-wh-panel' ${local?"style='display:none'":''}>
      <h4>${e(t('devices'))} · ${e(room?.name||t('wh_no_room'))}</h4>
      ${specialist('dell_add',t('wh_add_display'))}
      <div class='mm-wh-list'>${deviceRows.map(([id,x])=>entry(id,x.name||id,id===currentDevice,'select_device')).join('')}</div>
      <h4>${e(t('wh_assign_supported'))}</h4>
      <label>${e(t('wh_foundation_source'))}${select('new_source',d.newSource,
        [['',t('wh_choose_discovered_source')],...sourceRows])}</label>
      <button type='button' data-wh-action='add_device' ${d.newSource===''||!room?'disabled':''}>${e(t('wh_assign_device'))}</button>
      <small>${e(t('wh_single_save'))}</small>
    </section><section class='mm-wh-panel'>
      <h4>${e(selectedDevice?.name||t('wh_select_device'))}</h4>
      ${selectedDevice?`<small>${e(selectedDevice.name||currentDevice)} · ${e(selectedDevice.foundation_concept||'')}</small>
        ${membershipSettings(selectedDevice)}
        ${deviceSettings()}
        ${local?'':`<button type='button' class='danger' data-wh-action='delete_device'>${e(t(deviceFirst?'wh_unassign_room':'wh_remove_device'))}</button>`}`:''}
    </section></div>`;
  }else{
    const cast=selectedActivity?.devices||[];
    const typeOptions=(d.deviceContract?.activity_types||RHI_MM_WHOLE_TYPES).map(x=>[x,t(({"watch_tv":"wh_watch_tv","watch_hdmi":"wh_watch_hdmi","watch_source":"wh_watch_source","listen_music":"wh_listen_music","play_game":"wh_play_game","work_on_pc":"wh_work_on_pc"})[x])]);
    const targets=deviceRows.filter(([,x])=>['display','amplifier'].includes(x.foundation_concept)&&
      x.entity.startsWith('media_player.'));
    const computerActivity=d.newType==='work_on_pc';
    const computers=deviceRows.filter(([,x])=>x.foundation_concept==='network'&&x.role==='computer');
    const routeTargets=computerActivity?targets.filter(([,x])=>x.foundation_concept==='display'):targets;
    const players=computerActivity?computers:deviceRows.filter(([,x])=>x.entity.startsWith('media_player.')&&
      (d.newType==='listen_music'?d.sources.some(source=>
        source.entity===x.entity&&source.candidate===x.foundation_candidate_id&&
        source.native_can_play===true):x.foundation_concept==='source'));
    const preferredTarget=routeTargets.find(([k])=>k===d.newActivityTarget)?.[0]||
      (computerActivity||d.newType==='listen_music'?'':targets.length===1?targets[0][0]:'');
    const chosenTarget=room?.devices?.[preferredTarget];
    const nativeTarget=d.sources.find(x=>x.entity===chosenTarget?.entity&&
      x.candidate===chosenTarget?.foundation_candidate_id);
    const offeredInputs=nativeTarget?.source_list||[];
    const needsPlayer=['watch_source','play_game','work_on_pc'].includes(d.newType);
    const needsRoute=computerActivity?!!chosenTarget:d.newType!=='listen_music'||!!offeredInputs.length;
    const renderSteps=phase=>{
      const steps=Array.isArray(selectedActivity?.[phase])?selectedActivity[phase]:[];
      return `<section class='mm-wh-steps'><h4>${phase==='steps'?t('wh_start_actions'):t('wh_stop_actions')}</h4>
        ${steps.map((step,i)=>{
          const currentSource=room?.devices?.[step.device];
          const selected=d.sources.find(s=>s.entity===currentSource?.entity&&s.candidate===currentSource?.foundation_candidate_id);
          const options=step.type==='sound_mode'?selected?.sound_mode_list||[]:selected?.source_list||[];
          const original=(step.candidates||[])[0]||'';
          const list=[['',t('wh_choose_input')],...options.map(x=>[x,x])];
          const pending=!!original&&(!options.length||selected?.available===false||
            (!!selected?.native_state&&!['on','playing','paused','idle','buffering'].includes(selected.native_state)));
          if(original&&!options.includes(original))list.push([original,original+' · '+t(pending?'wh_route_pending':'wh_not_in_list')]);
          let val='';
          if(['source','sound_mode'].includes(step.type))
            val=`<label>${e(t('script_action_'+step.type))}${select(`step_value:${phase}:${i}`,original,list,(!original||(!pending&&!options.includes(original)))?"aria-invalid='true' style='border-color:var(--error-color,#db4437)'":'')}</label>
              ${pending?`<small class='mm-muted'>${e(t('wh_route_pending'))}</small>`:!options.length?`<small class='mm-room-error'>${e(t('action_unavailable'))} · ${e(t('wh_input_help'))}</small>`:!original||!options.includes(original)?`<small class='mm-room-error'>${e(rhiMmWholeLocalMessage('Choose a verified native input for this activity.',t))}</small>`:''}`;
          else if(step.type==='volume')val=`<label>${e(t('wh_volume_scale'))}${field(`step_value:${phase}:${i}`,step.level??.5,'number','min="0" max="1" step="0.01"')}</label>`;
          else if(step.type==='mute')val=`<label>${e(t('script_action_mute'))}${select(`step_value:${phase}:${i}`,String(step.value===true),[['true',t('mute')],['false',t('unmute')]])}</label>`;
          else if(step.type==='remote_key')val=`<label>${e(t('wh_native_key'))}${field(`step_value:${phase}:${i}`,step.value||'')}</label>`;
          else if(step.type==='delay')val=`<label>${e(t('wh_delay'))}${field(`step_value:${phase}:${i}`,step.milliseconds??0,'number','min="0" max="30000" step="1"')}</label>`;
          else if(step.type==='wait_until')val=`<label>${e(t('wh_wait_state'))}${select(`step_state:${phase}:${i}`,step.states?.[0]||'on',
              (room?.devices?.[step.device]?.foundation_concept==='network'?['home','not_home']:['on','off','playing','paused','idle','standby','buffering']).map(x=>[x,x]))}</label>
              <label>${e(t('wh_timeout'))}${field(`step_timeout:${phase}:${i}`,step.timeout??15,'number','min="1" max="300" step="1"')}</label>`;
          return `<div class='mm-wh-step'><strong>${i+1}</strong>
            <label>${e(t('device'))}${select(`step_device:${phase}:${i}`,step.device||'',
              cast.map(k=>[k,room?.devices?.[k]?.name||k]))}</label>
            <label>${e(t('wh_action'))}${select(`step_type:${phase}:${i}`,step.type,
              (d.deviceContract?.step_types||RHI_MM_WHOLE_STEPS).map(x=>[x,t('script_action_'+x)]))}</label>
            ${val}
            ${!['wait_until','delay'].includes(step.type)?`<label>${e(t('wh_override_delay'))}${field(`step_override:${phase}:${i}`,step.delay_ms??'','number','min="0" max="30000" step="1"')}</label>`:''}
            <div class='mm-wh-step-actions'>
              <button type='button' data-wh-action='step_up' data-phase='${phase}' data-index='${i}' ${i===0?'disabled':''} aria-label='${e(t('move_step_up'))}'>↑</button>
              <button type='button' data-wh-action='step_down' data-phase='${phase}' data-index='${i}' ${i===steps.length-1?'disabled':''} aria-label='${e(t('move_step_down'))}'>↓</button>
              <button type='button' class='danger' data-wh-action='step_remove' data-phase='${phase}' data-index='${i}' aria-label='${e(t('wh_remove_action'))}'>×</button>
            </div>
          </div>`;
        }).join('')}
        <button type='button' data-wh-action='step_add' data-phase='${phase}' ${cast.length?'':'disabled'}>${e(t(phase==='steps'?'wh_add_start':'wh_add_stop'))}</button>
      </section>`;
    };
    content=`<div class='mm-wh-grid'><section class='mm-wh-panel' ${local?"style='display:none'":''}>
      <h4>${e(t('activities'))} · ${e(room?.name||t('wh_no_room'))}</h4>
      <div class='mm-wh-list'>${activityRows.map(([id,x])=>entry(id,x.name||id,id===currentActivity,'select_activity')).join('')}</div>
      <label>${e(t('wh_activity_method'))}${select('activity_create_mode',d.activityCreateMode,[['capture',t('capture_create')],['manual',t('wh_create_activity')],...(selectedActivity?[['update',t('capture_update')]]:[])])}</label>
      ${d.activityCreateMode==='update'?`<p><b>${e(selectedActivity?.name||t('wh_choose_activity'))}</b></p>`:`<label>${e(t('wh_name'))}${field('new_activity',d.newActivity)}</label>
      <label>${e(t('wh_type'))}${select('new_type',d.newType,typeOptions)}</label>`}
      ${d.activityCreateMode==='manual'?`${(needsPlayer||d.newType==='listen_music')&&(players.length||computerActivity)?
        `<label>${e(t(computerActivity?'wh_computer':'role_source'))} ${select('new_activity_source',d.newActivitySource,
           [['',t('wh_choose_source')],...players.map(([key,x])=>[key,x.name||key])])}</label>`:''}
      ${routeTargets.length?`<label>${e(t(computerActivity?'wh_optional_display':'wh_route_target'))}
        ${select('new_activity_target',preferredTarget,
           [['',t(computerActivity?'wh_no_display':'wh_destination')],...routeTargets.map(([key,x])=>[key,x.name||key])])}</label>`:''}
      ${computerActivity?`<small>${e(t('wh_network_readiness'))}</small>`:''}
      ${needsRoute?`<label>${e(t('wh_verified_input'))}
        ${select('new_activity_input',d.newActivityInput,
          [['',t('wh_actual_input')],...offeredInputs.map(x=>[x,x])])}</label>
        <small>${e(t('wh_input_help'))}</small>`:''}
      <button type='button' data-wh-action='add_activity'>${e(t('wh_create_activity'))}</button>`:''}
      ${!local&&deviceRows.length&&d.activityCreateMode!=='manual'?`<section class='mm-wh-steps'>
        <h4>${e(t('capture_title'))}</h4><p class='mm-muted'>${e(t('capture_help'))}</p>
        <button type='button' data-wh-action='capture_refresh' ${d.rawDraft!=null?'disabled':''}>${e(t('capture_refresh'))}</button>
        <div class='mm-wh-cast'>${deviceRows.filter(([key,x])=>(d.activityCreateMode!=='update'||selectedActivity?.devices.includes(key))&&(x.entity?.startsWith('media_player.')||(x.foundation_concept==='network'&&x.role==='computer'))).map(([key,x])=>`<label class='mm-wh-check'>${field('capture_device:'+key,(d.captureDevices||[]).includes(key),'checkbox')}${e(x.name||key)}</label>`).join('')}</div>
        <label class='mm-wh-check'>${field('capture_volume',d.captureVolume===true,'checkbox')}${e(t('capture_volume'))}</label>
        <label class='mm-wh-check'>${field('capture_mute',d.captureMute===true,'checkbox')}${e(t('capture_mute'))}</label>
        ${d.activityCreateMode==='update'?`<button type='button' data-wh-action='capture_update' ${rhiMmWholeCaptureRequest(d,true)?'':'disabled'}>${e(t('capture_update'))}</button>`:`<button type='button' data-wh-action='capture_new' ${rhiMmWholeCaptureRequest(d)?'':'disabled'}>${e(t('capture_create'))}</button>`}
        <small>${e(t('capture_review'))}</small></section>`:''}
    </section><section class='mm-wh-panel'>
      <h4>${e(selectedActivity?.name||t('wh_choose_activity'))}</h4>
      ${selectedActivity?`<label>${e(t('wh_activity_name'))}${field('activity_name',selectedActivity.name||'')}</label>
        <label>${e(t('wh_type'))}${select('activity_type',selectedActivity.activity_type||'watch_tv',typeOptions)}</label>
        <label class='mm-wh-check'>${field('activity_favorite',selectedActivity.favorite===true,'checkbox')}${e(t('favorite'))}</label>
        ${selectedActivity.activity_type==='work_on_pc'?`<label>${e(t('wh_pc_application'))}${select('activity_computer_application',selectedActivity.computer_application||'',[['',t('wh_pc_default')],...rhiMmPcApplicationIds(deviceRows.find(([k,x])=>cast.includes(k)&&x.foundation_concept==='network'&&x.role==='computer')?.[1]).map(id=>[id,id])])}</label>`:''}
        ${roomAreas.length?`<label>${e(t('wh_room_area_optional'))}${select('activity_room_area',selectedActivity.room_area||'',roomAreaChoices)}</label>`:''}
        <h4>${e(t('wh_step_devices'))}</h4>
        ${deviceFirst?`<ol class='mm-wh-cast-order'>${cast.map(key=>`<li>${e(room.devices[key]?.name||key)}</li>`).join('')}</ol>
          ${specialist('activity_devices',t('wh_edit_cast_order'))}`:`<div class='mm-wh-cast'>${deviceRows.map(([key,x])=>`<label class='mm-wh-check'>${field('activity_cast:'+key,cast.includes(key),'checkbox')}${e(x.name||key)}</label>`).join('')}</div>`}
        <h4>${e(t('wh_step_actions'))}</h4>
        ${renderSteps('steps')}${renderSteps('stop_steps')}
        ${!local?`<section class='mm-wh-edit-section'><h4>${e(t('wh_advanced_activity'))}</h4><div class='mm-wh-step-actions'>${specialist('cec_activity',t('wh_cec_relationships'))}${specialist('button_mapping',t('wh_remote_mapping'))}${specialist('macro_manage',t('wh_shortcuts'))}${specialist('script_step',t('wh_action_editor'))}</div></section>`:''}
        ${local?'':`<button type='button' class='danger' data-wh-action='delete_activity'>${e(t('settings_remove_activity'))}</button>`}`:''}
    </section></div>`;
  }
  return `<section class='mm-wh-editor mm-surface' data-mm-flow-editor>
    <header class='mm-wh-header'><div><h2>${e(t('settings'))}</h2>${local?`<p>${e(t('expert_selected'))}</p>`:''}</div>
      <div class='mm-wh-step-actions'>
        ${deviceFirst&&!d.dirty&&d.rawDraft==null?`<button type='button' data-wh-action='open_expert'>${e(t('wh_expert_yaml'))}</button>`:''}
        <span class='mm-wh-draft'>${e(t(d.dirty?'whole_home_leave_title':'expert_saved'))}</span></div></header>
    ${localSections.length?`<nav class='mm-wh-tabs' style='--mm-wh-tab-count:${localSections.length}' aria-label='${e(t('wh_categories'))}'>
      ${localSections.map(([id,label,icon])=>`<button type='button' data-wh-action='tab'
        data-wh-id='${id}' aria-pressed='${d.tab===id}'>
        <ha-icon icon='${icon}'></ha-icon>${e(label)}</button>`).join('')}
    </nav>`:''}
    ${!local&&d.tab==='discovery'&&rooms.length?`<div class='mm-wh-roomselect'><label>${e(t('wh_room'))}
      ${select('bulk_room',d.bulkRoom,[['',t('wh_choose_room')],...rooms.map(([id,r])=>[id,r.name||id])])}</label></div>`:''}
    ${!local&&d.tab!=='rooms'&&d.tab!=='discovery'&&(!deviceFirst||d.tab!=='devices')&&rooms.length?`<div class='mm-wh-roomselect'><label>${e(t('wh_room'))}
      ${select('room_select',d.room,rooms.map(([id,r])=>[id,r.name||id]))}</label></div>`:''}
    ${d.validationDetail?(()=>{const issues=rhiMmWholeIssues(d);return `<section class='mm-room-error mm-selectable' role='alert'>
      <strong>${e(t(d.validationStale?'expert_validation_stale':'expert_attention'))}</strong>
      <p>${e(t(d.validationStale?'expert_recheck':'expert_correct'))}</p>
      ${!local&&d.rawDraft==null&&rhiMmWholeRepairable(d).length?`<button type='button' data-wh-action='repair_bindings'>${e(t('review'))} ${rhiMmWholeRepairable(d).length} ${e(t('wh_saved_links'))}</button><p>${e(t('wh_review_links'))}</p>`:''}
      ${issues.groups.map(group=>`<section class='mm-wh-edit-section'><h4>${e(group.name)} · ${group.items.length}</h4>${group.items.map(item=>`<div class='mm-wh-issue-row'><span><b>${e(item.object)}</b> · ${[...new Set((item.reasons||[item]).map(reason=>reason.repair?t(reason.repair):rhiMmWholeLocalMessage(reason.message,t)))].map(e).join(' · ')}</span>${d.rawDraft==null?`<button type='button' data-wh-action='focus_issue' data-wh-id='${e(item.path)}'>${e(t('expert_fix'))}</button>`:''}</div>`).join('')}</section>`).join('')}
      ${issues.general.map(line=>`<p>${e(line)}</p>`).join('')}
      ${remediation}
      <button type='button' data-mm-copy='issues'>${e(t('copy_issues'))}</button><span data-mm-clipboard-status role='status'></span><textarea readonly hidden data-mm-copy-fallback aria-label='${e(t('copy_issues_manual'))}' rows='6'>${e(d.validationDetail)}</textarea>
      <details><summary>${e(t('expert_details'))}</summary><p style='white-space:pre-wrap'>${e(d.validationDetail)}</p></details>
    </section>`;})():''}
    ${d.error&&d.error!==d.validationDetail?`<div class='mm-room-error mm-selectable' role='alert'><p style='white-space:pre-wrap'>${e(rhiMmWholeLocalMessage(d.error,t))}</p>${!d.validationDetail?`<button type='button' data-mm-copy='issues'>${e(t('copy_issues'))}</button><span data-mm-clipboard-status role='status'></span><textarea readonly hidden data-mm-copy-fallback aria-label='${e(t('copy_issues_manual'))}' rows='6'>${e(d.error)}</textarea>`:''}</div>`:''}
    ${d.rawDraft==null?content:''}
    <details class='mm-wh-expert' ${d.rawDraft!=null?'open':''}>
      <summary>${e(t(local?'expert_local_text':'expert_global_text'))}</summary>
      <div class='mm-wh-global' ${local?"style='display:none'":''}>
        <label>${e(t('wh_global_delay'))}
          ${field('global_delay',d.doc.default_step_delay_ms??0,'number','min="0" max="30000" step="1"')}</label>
        <label class='mm-wh-check'>${e(t('wh_enable_ux'))}
          ${field('global_enable',d.doc.enable_ux!==false,'checkbox')}</label>
      </div>
      ${!local&&!deviceFirst&&d.rawDraft==null&&Object.keys(d.doc.dell_displays||{}).length?`<section class='mm-wh-edit-section'><h4>${e(t('wh_dell_registrations'))}</h4><small>${e(t('wh_dell_help'))}</small><p>${Object.values(d.doc.dell_displays).map(x=>e(x.name)).join(', ')}</p><div class='mm-wh-step-actions'>${specialist('dell_edit',t('wh_rename_display'))}${specialist('dell_remove',t('wh_remove_display'))}</div></section>`:''}
      <h4>${e(t('expert_heading'))}</h4>
      <p>${e(t(local?'expert_local_help':'expert_global_help'))}</p>
      <textarea data-wh-raw spellcheck='false' wrap='off' rows='15'
        aria-label='${e(t(local?'expert_local_text':'expert_global_text'))}'>${e(rhiMmWholeText(d))}</textarea>
      <div class='mm-setup-actions'><button type='button' data-mm-copy='yaml'>${e(t('copy_yaml'))}</button><button type='button' data-mm-paste='yaml'>${e(t('paste_yaml'))}</button><span data-mm-clipboard-status role='status'></span></div>
      <button type='button' data-wh-action='review_yaml'>${e(t('expert_visual'))}</button>
      ${d.rawDraft!=null?`<button type='button' data-wh-action='discard_raw'>${e(t('expert_undo'))}</button>`:''}
    </details>
    <footer class='mm-wh-footer'>
      <span>${count(rooms.length,'room')} · ${count(deviceFirst?Object.keys(d.deviceCatalog).length:rooms.reduce((n,[,r])=>n+Object.keys(r.devices||{}).length,0),'device')} ·
        ${count(rooms.reduce((n,[,r])=>n+Object.keys(r.activities||{}).length,0),'activity')}</span>
      <button type='button' class='mm-wh-save' data-wh-action='review'>${e(t('whole_home_review_save'))}</button>
      <button type='button' data-mm-option-cancel>${e(t('setup_cancel'))}</button>
    </footer>
  </section>`;
}
function rhiMmWholeChange(d,key,value,checked=false){
  const {room,device,activity,ownerMode}=rhiMmWholeCurrent(d);
  if(d.tab==='discovery'&&d.detailAsset&&key.startsWith('device_')){
    const asset=d.logicalDevices.find(x=>x.asset_id===d.detailAsset);
    const linked=rhiMmWholeAssetBindings(d.doc.rooms[d.bulkRoom],asset);
    if(!d.bulkRoom||d.room!==d.bulkRoom||linked.length!==1||linked[0][0]!==d.device){d.error='Choose the exact room device before editing.';return false;}
  }
  if(d.localScope){
    const scope=d.localScope[0];
    const allowed=scope==='room'?key.startsWith('room_')&&key!=='room_select'||key==='new_room_area':
      scope==='device'?key.startsWith('device_'):
      key.startsWith('activity_')||key.startsWith('step_');
    if(!allowed){d.error='Only the selected object can change.';return false;}
  }
  const parts=key.split(':');
  const phase=parts[1],index=Number(parts[2]);
  const step=activity?.[phase]?.[index];
  const int=value===''?undefined:Number(value);
  const fail=message=>{d.error=message;return false;};
  if(key==='room_select'){
    if(!d.doc.rooms[value])return fail('Unknown room');
    d.room=value;d.device='';d.activity='';d.captureRoom=undefined;d.error='';return true;
  }
  if(key==='global_enable'){d.doc.enable_ux=checked;d.dirty=true;}
  else if(key==='global_delay'){
    if(!Number.isInteger(int)||int<0||int>(d.deviceContract?.max_step_delay_ms??30000))return fail('Delay must be 0–30000 ms');
    d.doc.default_step_delay_ms=int;d.dirty=true;
  }
  else if(key==='new_room')d.newRoom=value;
  else if(key==='new_room_area')d.newRoomArea=value;
  else if(key==='new_area')d.newArea=value;
  else if(key==='new_source')d.newSource=value;
  else if(key==='catalog_filter'){d.catalogFilter=value;d.selectedAssets=[];}
  else if(key==='catalog_type'){d.catalogType=value;d.selectedAssets=[];}
  else if(key==='catalog_query')d.catalogQuery=value;
  else if(key==='bulk_room'){
    if(value&&!d.doc.rooms[value])return fail('Choose a configured room');
    d.bulkRoom=value;d.room=value||d.room;d.selectedAssets=[];
    if(d.detailAsset){
      const asset=d.logicalDevices.find(x=>x.asset_id===d.detailAsset);
      const linked=rhiMmWholeAssetBindings(d.doc.rooms[d.room],asset);
      d.device=linked.length===1?linked[0][0]:'';
    }
  }
  else if(parts[0]==='catalog_selected'){
    if(!d.logicalDevices.some(x=>x.asset_id===key.slice('catalog_selected:'.length)))
      return fail('Unknown discovered device');
    const assetId=key.slice('catalog_selected:'.length);
    if(checked){if(!d.selectedAssets.includes(assetId))d.selectedAssets.push(assetId);}
    else d.selectedAssets=d.selectedAssets.filter(x=>x!==assetId);
  }
  else if(key==='activity_create_mode'){
    if(!['capture','manual','update'].includes(value)||value==='update'&&!activity)return fail('Choose an existing activity');
    if(d.activityCreateMode!==value){d.activityCreateMode=value;d.captureTarget=undefined;d.captureVolume=false;d.captureMute=false;}
  }
  else if(parts[0]==='capture_device'){
    const target=room?.devices?.[parts[1]];
    if(!target||!(target.entity?.startsWith('media_player.')||target.foundation_concept==='network'&&target.role==='computer')||
       d.activityCreateMode==='update'&&!activity?.devices.includes(parts[1]))return fail('Choose an existing room device');
    d.captureDevices=d.captureDevices||[];
    if(checked&&!d.captureDevices.includes(parts[1]))d.captureDevices.push(parts[1]);
    else if(!checked)d.captureDevices=d.captureDevices.filter(key=>key!==parts[1]);
  }
  else if(key==='capture_volume')d.captureVolume=checked;
  else if(key==='capture_mute')d.captureMute=checked;
  else if(key==='new_pc_application')d.newPcApplication=rhiMmWholeSlug(value).slice(0,40);
  else if(key==='new_activity')d.newActivity=value;
  else if(key==='new_type'){if(!(d.deviceContract?.activity_types||RHI_MM_WHOLE_TYPES).includes(value))return fail('Choose a valid activity type');d.newType=value;d.newActivityInput='';d.newActivitySource='';d.newActivityTarget='';d.captureType=undefined;}
  else if(key==='new_activity_target'){d.newActivityTarget=value;d.newActivityInput='';}
  else if(key==='new_activity_input')d.newActivityInput=value;
  else if(key==='new_activity_source')d.newActivitySource=value;
  else if(key==='default_step_delay_ms'){
    if(!Number.isInteger(int)||int<0||int>(d.deviceContract?.max_step_delay_ms??30000))return fail('Default delay must be 0–30000 ms');
    d.doc.default_step_delay_ms=int;d.dirty=true;
  }
  else if(key==='room_name'&&room){room.name=value;d.dirty=true;}
  else if(parts[0]==='room_area_name'&&room?.room_areas?.[parts[1]]){
    if(!value.trim()||value.trim().length>80)return fail('Room Area name must be 1–80 characters');
    room.room_areas[parts[1]].name=value;d.dirty=true;
  }
  else if(key==='room_area'&&room){
    if(value&&!Object.prototype.hasOwnProperty.call(d.areas,value))return fail('Area is not registered in HA');
    room.area_id=value||null;d.dirty=true;
  }
  else if(key==='device_label'&&device&&d.tab==='devices'&&!d.localScope&&d.deviceCatalog?.[d.deviceDetail]){
    if(!value.trim()||value.trim().length>80)return fail('Device name must be 1–80 characters');
    d.deviceCatalog[d.deviceDetail].device_label=value.trim();d.dirty=true;
  }
  else if(key==='device_name'&&device&&!ownerMode){device.name=value;d.dirty=true;}
  else if(key==='device_control_approved'&&device){device.control_approved=checked;d.dirty=true;}
  else if(key==='device_room_area'&&device&&!ownerMode){
    if(value&&!room?.room_areas?.[value])return fail('Choose a defined Room Area');
    if(value)device.room_area=value;else delete device.room_area;
    d.dirty=true;
  }
  else if(key==='device_resolve'&&device){
    const source=d.sources[Number(value)];
    const placeholder=String(device.entity).startsWith('REPLACE_WITH_');
    const known=d.sources.some(s=>s.entity===device.entity&&s.concept===device.foundation_concept);
    if(value===''||(!placeholder&&known)||!source||
       source.concept!==device.foundation_concept||source.review_reason||
       !source.candidate||!source.entity_registry_id||!source.config_entry_id||
       !(device.foundation_concept==='network'?source.entity.startsWith('device_tracker.'):device.entity.startsWith('remote.')?source.entity.startsWith('remote.'):source.entity.startsWith('media_player.')))
      return fail('Choose an exact compatible native device');
    if(!ownerMode&&Object.values(room?.devices||{}).some(x=>x!==device&&x.entity===source.entity))
      return fail('This device is already assigned to the room');
    const linked=(ownerMode?Object.values(d.deviceCatalog):Object.values(d.doc.rooms).flatMap(r=>Object.values(r.devices||{})))
      .filter(x=>x!==device&&rhiMmAssetId(x)!==rhiMmAssetId(device)&&x.entity===source.entity);
    if(linked.length&&linked.some(x=>x.physical_id!==device.physical_id))
      return fail('This device belongs to an existing physical identity; review its shared assignment');
    const oldEntity=device.entity;
    const asset=rhiMmAssetId(device);
    rhiMmWholeEditDevice(device,x=>{
      if(x.entity!==oldEntity)return;
      if(d.canonicalWire&&oldEntity!==source.entity){
        if(!x.asset_id)x.asset_id=asset;
        if(!x.physical_id)x.physical_id=oldEntity;
      }
      Object.assign(x,{entity:source.entity,foundation_candidate_id:source.candidate,
        foundation_entity_registry_id:source.entity_registry_id,
        foundation_config_entry_id:source.config_entry_id,
        foundation_device_registry_id:source.native_device_id,
        foundation_provider:source.provider});
      if(!placeholder)x.control_approved=false;
      if(x.foundation_concept==='network'){delete x.computer_agent;delete x.computer_io;delete x.windows_native;}
    });
    d.dirty=true;
  }
  else if(key==='device_candidate'&&device){
    const approved=d.sources.find(s=>s.entity===device.entity&&s.concept===device.foundation_concept
      &&s.candidate===value);
    if(!approved)return fail('This exact native device is not selected in Foundation');
    device.foundation_candidate_id=approved.candidate;
    device.foundation_entity_registry_id=approved.entity_registry_id;
    device.foundation_config_entry_id=approved.config_entry_id;
    device.foundation_device_registry_id=approved.native_device_id;
    device.foundation_provider=approved.provider;
    device.control_approved=false;if(device.foundation_concept==='network'){delete device.computer_agent;delete device.computer_io;delete device.windows_native;}d.dirty=true;
  }
  else if(key==='device_windows_enable'&&device){
    if(device.foundation_concept!=='network')return fail('Choose a network computer');
    if(checked&&(device.computer_agent||Object.keys(device.computer_io||{}).length))
      return fail('Remove the existing HASS.Agent bindings before selecting Windows management');
    const addresses=d.sources.find(s=>s.entity===device.entity&&s.candidate===device.foundation_candidate_id)?.network_ipv4_choices||[];
    rhiMmWholeEditDevice(device,x=>{
      if(!checked)delete x.windows_native;
      else if(!x.windows_native)x.windows_native={host:addresses.length===1?addresses[0]:'',computer_name:'',endpoint:'RhiMultimedia',credential_ref:'',ca_file:'',applications:[]};
    });d.dirty=true;
  }
  else if(key.startsWith('device_windows:')&&device){
    const name=key.split(':')[1];
    if(!device.windows_native||!['host','computer_name','endpoint','credential_ref','ca_file','applications'].includes(name))
      return fail('Choose an exact Windows management setting');
    const target=name==='applications'?value.split(',').map(x=>x.trim()).filter(Boolean):value.trim();
    rhiMmWholeEditDevice(device,x=>{x.windows_native[name]=target;});d.dirty=true;
  }
  else if(key==='device_computer_agent'&&device){
    if(device.foundation_concept!=='network'||device.windows_native)return fail('Choose a network computer without native Windows management');
    const source=d.sources.find(s=>s.candidate===value&&s.concept==='source'&&s.provider==='hass_agent'&&!s.review_reason&&s.entity.startsWith('media_player.')&&s.entity_registry_id&&s.config_entry_id&&s.native_device_id);
    if(value&&!source)return fail('Choose a current exact HASS.Agent media endpoint');
    if(source&&Object.values(d.doc.rooms).some(r=>Object.values(r.devices||{}).some(x=>x.entity===source.entity||(x.computer_agent?.entity===source.entity&&(x.physical_id||x.entity)!==(device.physical_id||device.entity)))))return fail('This agent belongs to another configured device');
    rhiMmWholeEditDevice(device,x=>{if(!source)delete x.computer_agent;else x.computer_agent={entity:source.entity,foundation_concept:'source',foundation_candidate_id:source.candidate,foundation_entity_registry_id:source.entity_registry_id,foundation_config_entry_id:source.config_entry_id,foundation_device_registry_id:source.native_device_id,foundation_provider:source.provider,control_approved:true};});d.dirty=true;
  }
  else if(key.startsWith('device_computer_io:')&&device){
    const role=key.split(':')[1];
    if(device.foundation_concept!=='network'||device.windows_native||(!['shutdown','restart','launch','session','process'].includes(role)&&!/^(launch|process)_[a-z][a-z0-9_]{0,39}$/.test(role)&&!(d.deviceContract?.pc_keys||RHI_MM_PC_KEYS).some(key=>'key_'+key.toLowerCase()===role)))return fail('Choose an exact computer endpoint');
    const source=(d.computerIO||[]).find(s=>s.candidate===value);
    if(value&&(!source||!((['session','process'].includes(role)||role.startsWith('process_'))?source.entity.startsWith('sensor.'):role.startsWith('key_')?source.entity.startsWith('button.'):source.entity.startsWith('button.')||source.entity.startsWith('switch.'))))return fail('Choose a compatible HASS.Agent endpoint');
    if(source&&Object.entries(device.computer_io||{}).some(([k,x])=>k!==role&&(x.foundation_device_registry_id!==source.native_device_id||x.entity===source.entity)))return fail('Choose distinct endpoints on the same native HASS.Agent device');
    if(source&&Object.values(d.doc.rooms||{}).some(r=>Object.values(r.devices||{}).some(x=>(x.physical_id||x.entity)!==(device.physical_id||device.entity)&&Object.values(x.computer_io||{}).some(b=>b.foundation_device_registry_id===source.native_device_id))))return fail('This HASS.Agent device is assigned to another computer');
    rhiMmWholeEditDevice(device,x=>{x.computer_io=x.computer_io||{};if(!source)delete x.computer_io[role];else x.computer_io[role]={entity:source.entity,foundation_concept:'computer_io',foundation_candidate_id:source.candidate,foundation_entity_registry_id:source.entity_registry_id,foundation_config_entry_id:source.config_entry_id,foundation_device_registry_id:source.native_device_id,foundation_provider:'mqtt',control_approved:true};if(!Object.keys(x.computer_io).length)delete x.computer_io;});d.dirty=true;
  }
  else if(key==='device_role'&&device&&!ownerMode){device.role=value;d.dirty=true;}
  else if(key==='device_power'&&device){
    if(!['native','passive'].includes(value))return fail('Unknown power behaviour');
    rhiMmWholeEditDevice(device,x=>{x.power_mode=value;});d.dirty=true;
  }
  else if(key==='device_cec'&&device){
    rhiMmWholeEditDevice(device,x=>{x.hdmi_cec_enabled=checked;});d.dirty=true;
  }
  else if(key==='device_delay'&&device){
    if(!Number.isInteger(int)||int<0||int>(d.deviceContract?.max_step_delay_ms??30000))return fail('Delay must be 0–30000 ms');
    rhiMmWholeEditDevice(device,x=>{x.post_power_on_delay_ms=int;});d.dirty=true;
  }
  else if(key==='device_wol_mode'&&device){
    if(!['native','directed'].includes(value))return fail('Unknown Wake-on-LAN mode');
    if(value==='native'){
      rhiMmWholeEditDevice(device,x=>{x.wol_enabled=false;});
    }else{
      if(!device.entity.startsWith('media_player.')&&!device.entity.startsWith('remote.')&&
         !(device.foundation_concept==='network'&&device.entity.startsWith('device_tracker.')))
        return fail('WOL requires an authorized native media device');
      if(d.sources.some(x=>x.entity===device.entity&&
          x.candidate===device.foundation_candidate_id&&x.provider==='harmony'))
        return fail('Harmony hub power is only available through native activity control');
      const macs=rhiMmWholeVerifiedMacs(d,device);
      if(!macs.length)return fail('No verified native MAC published for this exact source. Check its HA Device Registry and current Foundation binding.');
      const existing=device.power_on?.action==='wake_on_lan.send_magic_packet'
        ?device.power_on.data:{};
      if(!macs.includes(existing?.mac)&&macs.length!==1)
        return fail('Choose an exact verified native MAC before enabling WOL');
      const mac=macs.includes(existing?.mac)?existing.mac:macs[0];
      const action={action:'wake_on_lan.send_magic_packet',
        data:{mac,broadcast_port:existing?.broadcast_port??9,
          ...(existing?.broadcast_address?{broadcast_address:existing.broadcast_address}:{})}};
      rhiMmWholeEditDevice(device,x=>{
        x.power_on=JSON.parse(JSON.stringify(action));x.wol_enabled=true;
      });
    }
    d.dirty=true;
  }
  else if(key==='device_wol_mac'&&device){
    const mac=String(value||'').trim().replaceAll('-',':').toLowerCase();
    if(!rhiMmWholeVerifiedMacs(d,device).includes(mac))
      return fail('MAC must match the current native HA Device Registry for this exact source');
    rhiMmWholeEditDevice(device,x=>{
      if(x.power_on?.action!=='wake_on_lan.send_magic_packet')
        x.power_on={action:'wake_on_lan.send_magic_packet',data:{mac,broadcast_port:9}};
      else x.power_on.data.mac=mac;
      x.wol_enabled=true;
    });d.dirty=true;
  }
  else if(key==='device_wol_ip'&&device){
    const ip=String(value||'').trim();
    const parts=ip.split('.');
    if(ip&&!(parts.length===4&&parts.every(p=>/^(?:0|[1-9][0-9]{0,2})$/.test(p)&&Number(p)<=255)&&ip!=='0.0.0.0'))
      return fail('Enter a valid IPv4 destination or leave empty for default broadcast');
    if(device.power_on?.action!=='wake_on_lan.send_magic_packet')return fail('Enable WOL first');
    rhiMmWholeEditDevice(device,x=>{
      if(ip)x.power_on.data.broadcast_address=ip;
      else delete x.power_on.data.broadcast_address;
    });d.dirty=true;
  }
  else if(key==='device_wol_port'&&device){
    if(!Number.isInteger(int)||int<1||int>65535)return fail('UDP port must be 1–65535');
    if(device.power_on?.action!=='wake_on_lan.send_magic_packet')return fail('Enable WOL first');
    rhiMmWholeEditDevice(device,x=>{x.power_on.data.broadcast_port=int;});d.dirty=true;
  }
  else if(key==='activity_name'&&activity){activity.name=value;d.dirty=true;}
  else if(key==='activity_favorite'&&activity){if(checked)activity.favorite=true;else delete activity.favorite;d.dirty=true;}
  else if(key==='activity_room_area'&&activity){
    if(value&&!room?.room_areas?.[value])return fail('Choose a defined Room Area');
    if(value)activity.room_area=value;else delete activity.room_area;
    d.dirty=true;
  }
  else if(key==='activity_type'&&activity){activity.activity_type=value;if(value!=='work_on_pc')delete activity.computer_application;d.dirty=true;}
  else if(key==='activity_computer_application'&&activity){
    const pc=Object.entries(room.devices||{}).find(([k,x])=>activity.devices.includes(k)&&x.foundation_concept==='network'&&x.role==='computer')?.[1];
    if(activity.activity_type!=='work_on_pc'||(value&&!rhiMmPcApplicationIds(pc).includes(value)))return fail('Choose a complete application pair on the selected PC');
    if(value)activity.computer_application=value;else delete activity.computer_application;d.dirty=true;
  }
  else if(parts[0]==='activity_cast'&&activity&&room?.devices?.[parts[1]]){
    const cast=new Set(activity.devices||[]);
    if(checked)cast.add(parts[1]);else cast.delete(parts[1]);
    if(!cast.size)return fail('At least one device must remain selected');
    activity.devices=[...cast];d.dirty=true;
  }
  else if(step&&parts[0]==='step_device'&&activity?.devices?.includes(value)){step.device=value;d.dirty=true;}
  else if(step&&parts[0]==='step_type'&&(d.deviceContract?.step_types||RHI_MM_WHOLE_STEPS).includes(value)){
    const device=step.device;const delay_ms=step.delay_ms;
    const defaults={source:{candidates:[]},sound_mode:{candidates:[]},volume:{level:.5},mute:{value:false},
      remote_key:{value:''},delay:{milliseconds:0},wait_until:{states:['on'],timeout:15}};
    Object.assign(step,{});
    for(const k of Object.keys(step))delete step[k];
    Object.assign(step,{type:value,device,...(defaults[value]||{})});
    if(delay_ms!==undefined&&!['delay','wait_until'].includes(value))step.delay_ms=delay_ms;
    d.dirty=true;
  }
  else if(step&&parts[0]==='step_value'){
    if(['source','sound_mode'].includes(step.type))step.candidates=value?[value]:[];
    else if(step.type==='remote_key')step.value=value;
    else if(step.type==='volume'){if(!Number.isFinite(int)||int<0||int>1)return fail('Volume must be 0–1');step.level=int;}
    else if(step.type==='mute'){if(!['true','false'].includes(value))return false;step.value=value==='true';}
    else if(step.type==='delay'){if(!Number.isInteger(int)||int<0||int>(d.deviceContract?.max_step_delay_ms??30000))return fail('Delay must be 0–30000 ms');step.milliseconds=int;}
    d.dirty=true;
  }
  else if(step&&parts[0]==='step_state'&&step.type==='wait_until'){step.states=[value];d.dirty=true;}
  else if(step&&parts[0]==='step_timeout'&&step.type==='wait_until'){
    if(!Number.isFinite(int)||int<1||int>300)return fail('Timeout must be 1–300 s');
    step.timeout=int;d.dirty=true;
  }
  else if(step&&parts[0]==='step_override'&&!['delay','wait_until'].includes(step.type)){
    if(value==='')delete step.delay_ms;
    else {if(!Number.isInteger(int)||int<0||int>(d.deviceContract?.max_step_delay_ms??30000))return fail('Delay must be 0–30000 ms');step.delay_ms=int;}
    d.dirty=true;
  }else return fail('Unsupported editor input');
  d.error='';return true;
}
function rhiMmWholeAction(d,action,id,phase,index){
  const {room,activity}=rhiMmWholeCurrent(d);
  const fail=message=>{d.error=message;return false;};
  if(d.localScope){
    const scope=d.localScope[0];
    const allowed=action==='discard_raw'||action==='focus_issue'||
      (scope==='room'&&['add_room_area','delete_room_area'].includes(action))||
      (scope==='activity'&&['step_add','step_remove','step_up','step_down'].includes(action));
    if(!allowed)return fail('Only the selected object can change.');
    if(action==='focus_issue'){
      const [,roomId,group,objectId]=String(id).split('.');
      if(roomId!==d.localScope[1]||(scope==='room'?(group==='devices'||group==='activities'):
         group!==(scope==='device'?'devices':'activities')||objectId!==d.localScope[2]))
        return fail('This issue is outside the selected object. Open its own Settings.');
    }
  }
  if(action==='discard_raw'){d.rawDraft=null;d.editableDraft='';d.error='';return true;}
  if(action==='edit_import'){
    const diagnostic=d.error;
    if(!d.editableDraft)return fail('No renderable imported configuration. Correct YAML syntax or structure first.');
    if(!rhiMmWholeAction(d,'apply_json',d.editableDraft))return false;
    d.editableDraft='';d.error=diagnostic;d.tab='rooms';d.settingsTab='rooms';d.workspace='settings';
    return true;
  }
  if(d.rawDraft!=null&&action!=='apply_json')return fail('Validate or discard advanced YAML edits before changing GUI configuration.');
  if(action==='apply_json'){
    try{
      const proposed=JSON.parse(id);
      if(!proposed||typeof proposed!=='object'||Array.isArray(proposed)||
          !proposed.rooms||typeof proposed.rooms!=='object'||Array.isArray(proposed.rooms)||
          !proposed.dell_displays||typeof proposed.dell_displays!=='object'||
          typeof proposed.enable_ux!=='boolean'||
          !Number.isInteger(proposed.default_step_delay_ms)||
          proposed.default_step_delay_ms<0||proposed.default_step_delay_ms>(d.deviceContract?.max_step_delay_ms??30000))
        return fail('Invalid advanced configuration');
      rhiMmWholeInstall(d,proposed,d.deviceCatalog);d.rawDraft=null;d.room=Object.keys(proposed.rooms)[0]||'';
      d.device='';d.activity='';d.dirty=true;d.error='';return true;
    }catch(_){return fail('Advanced configuration must be valid JSON');}
  }
  if(action==='apply_proposals'){
    const proposed=d.proposedRooms||{};
    if(!Object.keys(proposed).length)return fail('No safe native room suggestions available');
    let changed=0;
    // Suggestions only: never overwrite an already edited user role, room,
    // activity, physical identity or command policy. Resolve physical policy
    // against the current unsaved draft rather than the older proposal.
    for(const [roomId,suggestion] of Object.entries(proposed)){
      const existing=d.doc.rooms[roomId];
      if(existing&&existing.area_id!==suggestion.area_id)continue;
      const original=existing||{...JSON.parse(JSON.stringify(suggestion)),devices:{},activities:{}};
      for(const [key,device] of Object.entries(suggestion.devices||{})){
        if(original.devices[key]||Object.values(original.devices).some(x=>x.entity===device.entity))continue;
        const role=rhiMmWholeSharedRole(d,device);
        if(!role)continue;
        original.devices[key]=role;changed++;
      }
      for(const [key,activity] of Object.entries(suggestion.activities||{})){
        if(original.activities[key]||!activity.devices.every(k=>original.devices[k]&&
            original.devices[k].control_approved!==false))continue;
        original.activities[key]=JSON.parse(JSON.stringify(activity));changed++;
      }
      if(!existing&&Object.keys(original.devices).length){d.doc.rooms[roomId]=original;changed++;}
    }
    if(!changed)return fail('Existing setup preserved; review the listed source exceptions');
    d.room=Object.keys(d.doc.rooms)[0]||'';d.bulkRoom=d.room;d.device='';d.activity='';
    d.tab='rooms';d.dirty=true;d.error='';return true;
  }
  if(action==='repair_bindings'||action==='repair_binding'){
    const repairs=rhiMmWholeRepairable(d);
    const selected=action==='repair_binding'
      ?repairs.filter(row=>row.roomId+':'+row.key===id):repairs;
    if(!selected.length)return fail('No exact current native link can be safely reviewed. Inspect device/provider in Discovery.');
    for(const row of selected)
      Object.assign(d.doc.rooms[row.roomId].devices[row.key],row.metadata);
    d.room=selected[0].roomId;d.bulkRoom=d.room;d.device=selected[0].key;
    d.tab='devices';const asset=rhiMmAssetId(d.doc.rooms[d.room].devices[d.device]);
    d.roomDeviceEditor=!d.deviceContract||!d.deviceCatalog?.[asset];
    if(!d.roomDeviceEditor)d.deviceDetail=asset;
    d.dirty=true;d.error='';return true;
  }
  if(action==='focus_issue'){
    const asset=rhiMmWholeIssueAsset(d,id);
    if(asset&&!d.localScope&&d.deviceContract){
      d.tab='devices';d.settingsTab='devices';d.workspace='settings';
      d.deviceDetail=asset;d.roomDeviceEditor=false;return true;
    }
    const match=/^rooms\.([a-z][a-z0-9_]*)(?:\.(devices|activities)\.([a-z][a-z0-9_]*))?/.exec(id);
    if(!match||!d.doc.rooms[match[1]])return false;
    d.room=match[1];d.bulkRoom=d.room;d.tab=match[2]||'rooms';d.settingsTab=d.tab;d.workspace='settings';
    if(match[2]==='devices'){
      d.device=match[3];const linked=d.doc.rooms[d.room]?.devices?.[d.device];
      const asset=linked&&rhiMmAssetId(linked);
      const localField=/\.(name|role|room_area)$/.test(id);
      d.roomDeviceEditor=localField||!d.deviceContract||!d.deviceCatalog?.[asset];
      if(!d.roomDeviceEditor)d.deviceDetail=asset;
    }
    if(match[2]==='activities')d.activity=match[3];
    return true;
  }
  if(action==='select_asset'){
    if(!d.deviceCatalog?.[id]&&!Object.values(d.doc.rooms||{}).some(room=>
      Object.values(room.devices||{}).some(dev=>(dev.asset_id||dev.physical_id||dev.entity)===id)))return fail('Unknown configured device');
    d.deviceDetail=id;d.roomDeviceEditor=false;d.error='';return true;
  }
  if(action==='room_memberships'){
    if(!room)return fail('Choose a room first');
    d.tab='devices';d.settingsTab='devices';d.roomDeviceEditor=true;d.error='';return true;
  }
  if(action==='clear_wol'){
    const {device}=rhiMmWholeCurrent(d);
    if(device?.power_on?.action!=='wake_on_lan.send_magic_packet')return fail('No Wake-on-LAN override');
    delete device.power_on;delete device.wol_enabled;d.dirty=true;d.error='';return true;
  }
  if(action==='edit_membership'){
    try{
      const [roomId,key]=JSON.parse(id);
      if(!d.doc.rooms[roomId]?.devices?.[key])return fail('Unknown room relationship');
      d.room=roomId;d.device=key;d.deviceDetail=rhiMmAssetId(d.doc.rooms[roomId].devices[key]);d.roomDeviceEditor=true;d.tab='devices';d.settingsTab='devices';d.error='';return true;
    }catch(_){return fail('Unknown room relationship');}
  }
  if(action==='tab'){if(!['discovery','rooms','devices','activities'].includes(id))return false;d.tab=id;d.roomDeviceEditor=false;d.error='';return true;}
  if(action==='select_room'){if(!d.doc.rooms[id])return false;d.room=id;d.bulkRoom=id;d.device='';d.activity='';d.error='';return true;}
  if(action==='clear_selected'){d.selectedAssets=[];d.error='';return true;}
  if(action==='catalog_detail'){
    const asset=d.logicalDevices.find(x=>x.asset_id===id);
    if(!asset)return fail('Unknown discovered device');
    d.detailAsset=id;
    if(d.bulkRoom&&d.doc.rooms[d.bulkRoom])d.room=d.bulkRoom;
    const linked=rhiMmWholeAssetBindings(d.doc.rooms[d.room],asset);
    d.device=linked.length===1?linked[0][0]:'';d.error='';return true;
  }
  if(action==='remove_catalog'){
    if(!d.bulkRoom||!d.doc.rooms[d.bulkRoom])return fail('Choose a room first');
    const asset=d.logicalDevices.find(x=>x.asset_id===id);
    if(!asset)return fail('Unknown discovered device');
    const targetRoom=d.doc.rooms[d.bulkRoom];
    const linked=rhiMmWholeAssetBindings(targetRoom,asset);
    if(!linked.length)return fail('This device is not assigned to this room');
    if(linked.length!==1)return fail('Ambiguous or missing room binding. Review the native source and room assignments.');
    const [key]=linked[0];
    if(Object.values(targetRoom.activities||{}).some(a=>(a.devices||[]).includes(key)||
      [...(a.steps||[]),...(a.stop_steps||[])].some(step=>step.device===key)||
      Object.values(a.button_map||{}).some(b=>b.device===key)||
      Object.values(a.macros||{}).some(m=>(m.steps||[]).some(step=>step.device===key))))
      return fail('This device is used in an activity. Remove or update the activity first');
    delete targetRoom.devices[key];
    d.device='';d.dirty=true;d.error='';return true;
  }
  if(action==='bulk_remove'){
    if(!d.bulkRoom||!d.doc.rooms[d.bulkRoom])return fail('Choose a room first');
    const before=rhiMmWholeSnapshot(d),selected=d.selectedAssets.slice();
    const previousDirty=d.dirty,previousDevice=d.device;
    let removed=0;
    for(const assetId of selected){
      const asset=d.logicalDevices.find(x=>x.asset_id===assetId);
      if(!asset){rhiMmWholeInstall(d,before);d.dirty=previousDirty;d.device=previousDevice;
        return fail('Unknown selected device');}
      const exists=rhiMmWholeAssetBindings(d.doc.rooms[d.bulkRoom],asset).length;
      if(!exists)continue;
      if(!rhiMmWholeAction(d,'remove_catalog',assetId)){
        const message=d.error;
        rhiMmWholeInstall(d,before);d.dirty=previousDirty;d.device=previousDevice;
        return fail('No devices unassigned: '+message);
      }
      removed++;
    }
    d.selectedAssets=[];d.error=removed?'':'Selected devices were not assigned to this room';
    return true;
  }
  if(action==='bulk_assign'){
    if(!d.bulkRoom||!d.doc.rooms[d.bulkRoom])return fail('Choose a room for assignment');
    const before=rhiMmWholeSnapshot(d),selected=d.selectedAssets.slice();
    const previous={room:d.room,device:d.device,tab:d.tab,dirty:d.dirty,detailAsset:d.detailAsset,newSource:d.newSource};
    const restore=()=>{rhiMmWholeInstall(d,before);Object.assign(d,previous);};
    let done=0;
    for(const assetId of selected){
      const asset=d.logicalDevices.find(x=>x.asset_id===assetId);
      if(!asset){restore();return fail('Unknown selected logical device');}
      const exists=rhiMmWholeAssetBindings(d.doc.rooms[d.bulkRoom],asset).length;
      if(exists>1){restore();return fail('Ambiguous or missing room binding. Review the native source and room assignments.');}
      if(exists)continue;
      if(!rhiMmWholeAction(d,'assign_catalog',assetId)){
        const message=d.error;
        restore();
        return fail('No devices assigned: '+message);
      }
      done++;
    }
    d.tab='discovery';d.room=d.bulkRoom;d.selectedAssets=[];
    d.detailAsset=selected[0]||d.detailAsset;
    d.device='';d.error=done?'': 'All selected devices are already assigned to this room';
    return true;
  }
  if(action==='assign_catalog'){
    if(!d.bulkRoom||!d.doc.rooms[d.bulkRoom])return fail('Choose a configured room before assigning a source');
    d.room=d.bulkRoom;
    const target=d.doc.rooms[d.room];
    const asset=(d.logicalDevices||[]).find(x=>x.asset_id===id);
    if(!asset)return fail('Unknown logical device');
    const existing=rhiMmWholeAssetBindings(target,asset);
    if(existing.length>1)return fail('Ambiguous or missing room binding. Review the native source and room assignments.');
    if(existing.length===1){d.device=existing[0][0];d.detailAsset=id;d.tab='discovery';d.error='';return true;}
    const owner=d.deviceCatalog?.[id];
    const media=(asset.candidates||[]).filter(x=>x.entity_id.startsWith('media_player.'));
    const candidate=owner?(asset.candidates||[]).find(x=>x.entity_id===owner.entity&&
      x.concept===owner.foundation_concept&&x.candidate_id===owner.foundation_candidate_id):
      media.find(x=>x.provider==='androidtv_remote')&&new Set(media.map(x=>x.concept)).size>1?null:
      media[0]||asset.candidates?.[0];
    if(!candidate)return fail('Choose the exact display or source in Devices before assigning this device');
    const index=d.sources.findIndex(s=>s.entity===candidate?.entity_id&&
      s.candidate===candidate?.candidate_id&&s.concept===candidate?.concept);
    if(index<0)return fail('Foundation source identity changed; reopen configuration');
    d.newSource=String(index);
    const assigned=rhiMmWholeAction(d,'add_device');
    if(assigned){d.detailAsset=id;d.tab='discovery';}
    return assigned;
  }
  if(action==='select_device'){if(!room?.devices?.[id])return false;d.device=id;d.error='';return true;}
  if(action==='select_activity'){if(!room?.activities?.[id])return false;d.activity=id;d.error='';return true;}
  if(action==='add_room'){
    const key=rhiMmWholeSlug(d.newRoom);
    if(!/^[a-z][a-z0-9_]*$/.test(key)||key.length>80)return fail('Enter a valid room name');
    if(d.doc.rooms[key])return fail('Room already exists');
    if(d.newArea&&!d.areas[d.newArea])return fail('Choose a registered HA Area');
    d.doc.rooms[key]={name:d.newRoom.trim(),area_id:d.newArea||null,devices:{},activities:{}};
    d.room=key;d.bulkRoom=key;d.device='';d.activity='';d.newRoom='';d.tab='discovery';
  }else if(action==='add_room_area'){
    if(!room)return fail('Choose a room first');
    const name=d.newRoomArea.trim(),key=rhiMmWholeSlug(name);
    if(!name||name.length>80||!/^[a-z][a-z0-9_]*$/.test(key))
      return fail('Enter a valid Room Area name');
    room.room_areas||={};
    if(room.room_areas[key]||
        Object.values(room.room_areas).some(x=>x.name.trim().toLowerCase()===name.toLowerCase()))
      return fail('Room Area already exists');
    room.room_areas[key]={name};d.newRoomArea='';
  }else if(action==='delete_room_area'){
    if(!room?.room_areas?.[id])return fail('Unknown Room Area');
    if(Object.values(room.devices||{}).some(x=>x.room_area===id)||
        Object.values(room.activities||{}).some(x=>x.room_area===id))
      return fail('Unassign the Room Area from devices and activities first');
    delete room.room_areas[id];
    if(!Object.keys(room.room_areas).length)delete room.room_areas;
  }else if(action==='delete_room'){
    if(!room)return false;
    delete d.doc.rooms[d.room];d.room=Object.keys(d.doc.rooms)[0]||'';d.device='';d.activity='';
  }else if(action==='add_device'){
    if(!room)return fail('Select a room first');
    const source=d.sources[Number(d.newSource)];
    if(!source||!source.entity||!source.candidate)return fail('Choose a Foundation-supported source');
    if((d.deviceCatalog?Object.values(d.deviceCatalog):Object.values(d.doc.rooms||{}).flatMap(r=>Object.values(r.devices||{})))
      .some(x=>x.computer_agent?.entity===source.entity))return fail('This media endpoint is already linked to a computer');
    if(source.concept==='network'&&d.sources.some(s=>s.concept!=='network'&&s.provider!=='hass_agent'&&
       (s.network_observations||[]).some(x=>x.candidate_id===source.candidate)))
      return fail('Choose the existing AV device; this tracker supplies its network information');
    if(source.review_reason==='ambiguous_candidate_identity')
      return fail('Conflicting Foundation candidates for this native entity. Review the source in Foundation before linking.');
    if(Object.values(room.devices||{}).some(x=>x.entity===source.entity))
      return fail('This native device is already assigned to the room');
    // The shared role helper retains existing physical resource policy.
    const base=source.concept==='network'?'computer':source.concept==='display'?'screen':source.concept==='amplifier'?'amplifier':'source';
    let key=base,n=2;while(Object.prototype.hasOwnProperty.call(room.devices,key))key=base+'_'+n++;
    const role=rhiMmWholeSharedRole(d,{name:source.label,entity:source.entity,
      foundation_concept:source.concept,foundation_candidate_id:source.candidate,
      foundation_entity_registry_id:source.entity_registry_id,
      foundation_config_entry_id:source.config_entry_id,
      foundation_device_registry_id:source.native_device_id,
      foundation_provider:source.provider,
      control_approved:source.concept!=='network'&&source.available===true&&!source.review_reason,
      physical_id:source.logical_asset_id||source.entity,
      asset_id:source.logical_asset_id||source.entity,
      role:source.concept==='network'?'computer':source.concept==='display'?'display':source.concept==='amplifier'?'receiver':
        source.entity.startsWith('remote.')?'remote':'player',
      ...(source.concept==='network'?{on_states:['home']}:{}),
      power_mode:source.entity.startsWith('remote.')?'passive':'native'});
    if(!role)return fail('Choose the existing speech-capable source for this shared device');
    room.devices[key]=role;
    d.device=key;d.newSource='';
  }else if(action==='delete_device'){
    if(!room?.devices?.[d.device])return false;
    if(Object.values(room.activities||{}).some(x=>x.devices?.includes(d.device)))
      return fail('Device is used by an activity. Remove it from that activity first.');
    delete room.devices[d.device];d.device='';
  }else if(action==='add_activity'){
    if(!room)return fail('Choose a room first');
    const key=rhiMmWholeSlug(d.newActivity);
    if(!/^[a-z][a-z0-9_]*$/.test(key)||key.length>80)return fail('Enter an activity name');
    if(room.activities[key])return fail('Activity already exists');
    if(d.newType==='work_on_pc'){
      const pc=room.devices[d.newActivitySource];
      if(!pc||pc.foundation_concept!=='network'||pc.role!=='computer')
        return fail('Choose a configured computer in this room');
      const target=d.newActivityTarget;
      const screen=room.devices[target];
      const choice=d.newActivityInput;
      if(target){
        if(!screen||screen.foundation_concept!=='display'||!screen.entity.startsWith('media_player.'))
          return fail('Choose a configured native display');
        const native=d.sources.find(x=>x.entity===screen.entity&&x.candidate===screen.foundation_candidate_id);
        if(!choice||!(native?.source_list||[]).includes(choice))
          return fail('Choose an input that the selected native TV or receiver actually offers');
      }else if(choice)return fail('Choose a configured native display');
      room.activities[key]={name:d.newActivity.trim(),activity_type:'work_on_pc',
        devices:[d.newActivitySource,...(target?[target]:[])],
        steps:target?[{type:'source',device:target,candidates:[choice]}]:[],stop_steps:[]};
      d.activity=key;d.newActivity='';d.newActivityInput='';d.newActivitySource='';
      d.newActivityTarget='';d.tab='activities';d.dirty=true;d.error='';return true;
    }
    const entries=Object.entries(room.devices||{});
    const targets=entries.filter(([,x])=>['display','amplifier'].includes(x.foundation_concept)&&
      x.entity.startsWith('media_player.'));
    const playable=entries.filter(([,x])=>x.entity.startsWith('media_player.')&&
      d.sources.some(source=>source.entity===x.entity&&
        source.candidate===x.foundation_candidate_id&&source.native_can_play===true));
    const target=room.devices[d.newActivityTarget]?
      d.newActivityTarget:(d.newType==='listen_music'?'':targets.length===1?targets[0][0]:'');
    const selected=room.devices[target];
    const source=room.devices[d.newActivitySource];
    const kind=d.newType;
    const video=kind!=='listen_music';
    if(video&&!entries.some(([,x])=>x.foundation_concept==='display'&&
      x.entity.startsWith('media_player.')))
      return fail('Video activities require a native screen in this room');
    if(video&&(!selected||selected.foundation_concept==='source'))
      return fail('Select a configured TV or receiver for this activity');
    if(['watch_source','play_game'].includes(kind)&&
      (!source||source.foundation_concept!=='source'||!source.entity.startsWith('media_player.')))
      return fail('Choose one native player or console source from this room');
    const native=d.sources.find(x=>x.entity===selected?.entity&&
      x.candidate===selected?.foundation_candidate_id);
    const offered=native?.source_list||[];
    const choice=d.newActivityInput;
    if((video||choice)&&(!choice||!offered.includes(choice)))
      return fail('Choose an input that the selected native TV or receiver actually offers');
    if(kind==='listen_music'&&(!source||!playable.some(([key])=>key===d.newActivitySource)))
      return fail('Choose a native media player with real Play support for music');
    const cast=[];
    if(target)cast.push(target);
    // Optional receiver co-location is only a role suggestion, not proof of
    // physical audio routing or a second source. Users may edit the cast.
    if(video&&targets.length===2){
      const audio=targets.find(([k,x])=>x.foundation_concept==='amplifier'&&k!==target);
      if(audio)cast.push(audio[0]);
    }
    if(source&&!cast.includes(d.newActivitySource))cast.push(d.newActivitySource);
    if(!cast.length)return fail('Choose a native device for the activity');
    const steps=choice?[{type:'source',device:target,candidates:[choice]}]:[];
    if(kind==='listen_music')steps.push({type:'play',device:d.newActivitySource});
    room.activities[key]={name:d.newActivity.trim(),activity_type:kind,
      devices:cast,steps,stop_steps:[]};
    d.activity=key;d.newActivity='';d.newActivityInput='';d.newActivitySource='';
    d.newActivityTarget='';d.tab='activities';
  }else if(action==='delete_activity'){
    if(!room?.activities?.[d.activity])return false;
    delete room.activities[d.activity];d.activity='';d.activityCreateMode='capture';
  }else if(['step_add','step_remove','step_up','step_down'].includes(action)){
    const steps=activity?.[phase];
    if(!Array.isArray(steps)||!['steps','stop_steps'].includes(phase))return false;
    const i=Number(index);
    if(action==='step_add'){
      if(!activity.devices?.length)return fail('Choose activity devices first');
      steps.push({type:'delay',device:activity.devices[0],milliseconds:0});
    }else if(action==='step_remove'){if(i<0||i>=steps.length)return false;steps.splice(i,1);}
    else if(action==='step_up'){if(i<1||i>=steps.length)return false;[steps[i-1],steps[i]]=[steps[i],steps[i-1]];}
    else if(action==='step_down'){if(i<0||i>=steps.length-1)return false;[steps[i+1],steps[i]]=[steps[i],steps[i+1]];}
  }else return false;
  d.dirty=true;d.error='';return true;
}


// RHI Multimedia Premium: one-card native Home Assistant dashboard.
// Core owns look/feel; backend owns meaning and all physical writers.
const RHI_MM_UX_VERSION = '0.1.31';
const RHI_MM_HERO_ASSETS = Object.freeze({
  multimedia: 'multimedia-overview.svg',
  activities: 'multimedia-activities.svg',
  insights: 'multimedia-insights.svg',
});
function rhiMmHeroAsset(group){
  return `/rhi_multimedia/frontend/assets/heroes/${RHI_MM_HERO_ASSETS[group]}?v=${encodeURIComponent(RHI_MM_UX_VERSION)}`;
}

function rhiMmNativeArtwork(uri){
  // Accept actual HA/local proxy paths or HTTPS artwork, never constructed
  // remote lookup URLs, executable protocols or protocol-relative links.
  return typeof uri==='string'&&(
    /^\/(?!\/)[^\s<>"']+$/.test(uri)||/^https:\/\/[^\s<>"']+$/.test(uri))
    ?uri:'';
}
function rhiMmPlaybackTime(value){
  if(typeof value!=='number'||!Number.isFinite(value)||value<0)return '';
  const seconds=Math.floor(value),hours=Math.floor(seconds/3600),minutes=Math.floor(seconds%3600/60);
  return hours?hours+':'+String(minutes).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'):
    minutes+':'+String(seconds%60).padStart(2,'0');
}
function rhiMmDeviceArt(device,illustrationLabel,variant='thumbnail'){
  // Consume only a producer-published ref + Foundation-validated package
  // locator. No UI-side product/model catalog, remote hotlink or fake image.
  const kind=device?.role==='display'?'mdi:television':
    ['amplifier','receiver'].includes(device?.role)?'mdi:amplifier':'mdi:play-box-outline';
  const fallback=`<span class="mm-device-art mm-device-art-neutral"><ha-icon icon="${kind}"></ha-icon></span>`;
  const visual=device?.visual,presentation=visual?.presentation;
  const path=['thumbnail','card','detail'].includes(variant)?
    presentation?.variants?.[variant]:null;
  // A native registry model is a visual fact, not permission to send commands.
  // The backend still grants controls only through an approved Foundation
  // selection; never suppress an exact, catalog-registered illustration just
  // because that selection is under review.
  if(device?.product_profile?.identity_evidence!=='exact_native_ha_device_registry'||
     typeof device?.visual_ref!=='string'||visual?.visual_ref!==device.visual_ref||
     !device.visual_ref.startsWith('rhi_multimedia.')||
     visual?.kind!=='illustrative_generated'||
     presentation?.package_id!=='rhi_multimedia'||
     typeof path!=='string'||!/^assets\/devices\/[a-z0-9_-]+\.svg$/.test(path))
    return fallback;
  const alt=rhiUxEscape((device?.name||'')+' · '+illustrationLabel);
  const url=`/rhi_multimedia/frontend/${path}?v=${encodeURIComponent(RHI_MM_UX_VERSION)}`;
  return `<span class="mm-device-art" data-visual-ref="${rhiUxEscape(device.visual_ref)}" data-visual-variant="${variant}">
    <img src="${rhiUxEscape(url)}" alt="${alt}" loading="lazy" decoding="async" width="64" height="64">
  </span>`;
}

const MM_MODULES = [
  // The pinned Core shell needs a target to make a module button clickable.
  // One screen per module: do not render a redundant second-level Overview.
  {id:'overview',label:'Overview',target:'overview',items:[]},
  {id:'settings',label:'Settings',target:'settings',items:[]},
  {id:'discovery',label:'Discovery',target:'discovery',items:[]},
  {id:'insights',label:'Insights',target:'insights',items:[]},
];

// Presentation-only grouping: preserve exact native values and unknown vendor keys.
function rhiMmRemoteGroups(options){
  const keys=[...new Set(Array.isArray(options)?options.filter(k=>typeof k==='string'&&k.length):[])];
  const used=new Set();
  const take=(name,wanted)=>{const selected=wanted.flatMap(k=>keys.filter(x=>x===k&&!used.has(x)));
    for(const k of selected)used.add(k);return {name,keys:selected};};
  const groups=[
    take('navigation',['HOME','home','MENU','menu','top_menu','BACK','back','INFO','info','EXIT','exit','UP','up','DPAD_UP','LEFT','left','DPAD_LEFT','ENTER','select','ok','DPAD_CENTER','RIGHT','right','DPAD_RIGHT','DOWN','down','DPAD_DOWN']),
    take('media',['CHANNELUP','CHANNELDOWN','CHANNEL_UP','CHANNEL_DOWN','GUIDE','epg','VOLUMEUP','VOLUMEDOWN','VOLUME_UP','VOLUME_DOWN','vol_up','vol_down','PLAY','play','MEDIA_PLAY','PAUSE','pause','MEDIA_PAUSE','MEDIA_PLAY_PAUSE','MEDIA_STOP','stop','MEDIA_NEXT','MEDIA_PREVIOUS','MUTE','mute','VOLUME_MUTE']),
    take('numbers',Array.from({length:10},(_,i)=>String(i))),
    take('apps',['NETFLIX','AMAZON','RED','GREEN','BLUE','YELLOW','PROG_RED','PROG_GREEN','PROG_BLUE','PROG_YELLOW']),
  ];
  const other=keys.filter(k=>!used.has(k));if(other.length)groups.push({name:'more',keys:other});
  return groups.filter(group=>group.keys.length);
}

// A transient view of server-returned HA Options Flow schema. The HA backend
// alone validates and saves; unknown field types cannot be submitted.
function rhiMmOptionPairs(field){
  const raw=field?.selector?.select?.options??field?.options;
  if(!Array.isArray(raw))return [];
  return raw.map(o=>Array.isArray(o)?[o[0],o[1]??o[0]]:
    o&&typeof o==='object'?[o.value,o.label??o.value]:[o,o])
    .filter(([v])=>typeof v==='string');
}
function rhiMmOptionSupported(field){
  if(!field||typeof field.name!=='string')return false;
  // Real HA Options Flow schemas describe selectors WITHOUT a separate type.
  // Accept only the fields we can render faithfully; the backend validates
  // their values and is still the only configuration writer.
  if(field.selector!==undefined){
    const kinds=Object.keys(field.selector||{});
    if(kinds.length!==1)return false;
    return (kinds[0]==='text'&&field.selector.text!==null&&
            typeof field.selector.text==='object'&&field.selector.text.multiple!==true)||
      (kinds[0]==='select'&&rhiMmOptionPairs(field).length>0)||
      (kinds[0]==='boolean'&&typeof field.selector.boolean==='object')||
      (kinds[0]==='number'&&typeof field.selector.number==='object');
  }
  if(['string','boolean','integer','float'].includes(field.type))return true;
  return field.type==='select'&&rhiMmOptionPairs(field).length>0;
}
function rhiMmOptionDefaults(step){
  const values={};
  for(const field of step?.data_schema||[]){
    const suggestion=field?.description?.suggested_value;
    if(suggestion!==undefined&&suggestion!==null)values[field.name]=suggestion;
    else if(Object.prototype.hasOwnProperty.call(field,'default'))values[field.name]=field.default;
    else if(!field.required)continue; // No implicit write to optional native fields.
    else if(field.type==='boolean'||field.selector?.boolean)values[field.name]=false;
    else if(field.type==='string'||field.selector?.text)values[field.name]='';
    else if(field.type==='integer')values[field.name]=Number.isInteger(field.valueMin)?field.valueMin:0;
    else if(field.type==='float'||field.selector?.number)values[field.name]=0;
    else if(field.selector?.select?.multiple)values[field.name]=[];
    else if(field.type==='select'||field.selector?.select)values[field.name]=rhiMmOptionPairs(field)[0]?.[0];
  }
  return values;
}
const RHI_MM_SAVE_STEPS=new Set(['review','yaml','room_settings','tv_wake','speech_endpoint','harmony_owner','cec_device','cec_activity','button_value','macro_create','quick_edit_activity','script_defaults','dell_display','dell_remove','device_add','device_settings','device_edit','device_assign','device_unassign','device_remove']);
class HomeBrainMultimediaCard extends HTMLElement {
  static getStubConfig() { return {type:'custom:homebrain-multimedia-card'}; }
  constructor() {
    super(); this.attachShadow({mode:'open'});
    this.config={}; this._hass=null; this._view=''; this._room='';
    this._lastSignature=''; this._feedback=new Map();
    this._expanded=new Set();this._remoteSelections=new Map();this._remoteTabs=new Map();
    this._remotePress=null;this._onRemoteBlur=()=>this.cancelRemotePress();
    this._settingsCategory='locations';this._settingsSelections=new Map();
    this._wholeHomeFlow=false;this._wholeHome=null;
    this._wakeTest=null;
    this._destinationSelection=null;this._contextSelections=new Map();this._contextKey='';this._contextCards=[];this._planSummary=null;this._planRequest=0;
    this._diagnosticExport=null;this._diagnosticEpoch=0;
    this._optionsStep=null;this._optionsData={};this._optionsBusy=false;this._optionsDirty=false;
    this._optionsError='';this._optionsNotice='';this._optionsEpoch=0;this._optionsRevision=0;this._clipboardRequest=0;this._pendingNavigation=null;
    this._onLocation=()=>{
      this.cancelRemotePress();
      const route=this.currentRoute();
      if((this._optionsStep||this._optionsBusy)&&
         (this._wholeHomeFlow?!['settings','discovery'].includes(route.view):route.view!==this._view||route.room!==this._room||route.floor!==this._floor)&&
         this.hasUnsavedOptions()){
        this._pendingNavigation=route;
        // Browser Back must not silently discard a dirty native HA draft.
        const url=new URL(window.location.href);
        url.searchParams.set('multimedia_view',this._view||'discovery');
        if(this._room)url.searchParams.set('multimedia_room',this._room);
        else url.searchParams.delete('multimedia_room');
        if(this._floor)url.searchParams.set('multimedia_floor',this._floor);
        else url.searchParams.delete('multimedia_floor');
        window.history.replaceState(null,'',url.pathname+url.search+url.hash);
        this._optionRefresh();return;
      }
      if(!['settings','discovery','activities','devices'].includes(route.view)&&
         (this._optionsStep||this._optionsBusy)){
        void this.cancelOptions();
      }else{this._lastSignature='';this.render();}
    };
    this.shadowRoot.addEventListener('click',event=>this.onClick(event));
    // No browser-generated held-key command stream. Providers without an
    // explicitly qualified native repeat contract use discrete presses.
    this.shadowRoot.addEventListener('keydown',event=>{
      if(event.repeat&&['Enter',' '].includes(event.key)&&
         event.target?.closest?.('[data-device-action="remote_key"]'))event.preventDefault();
    });
    this.shadowRoot.addEventListener('pointerdown',event=>{
      this.startRemotePress(event);
      // iPad/Safari need not focus range inputs automatically on touch.
      const slider=event.target?.closest?.('input[data-media-audio="true"][data-device-input="volume"]');
      if(slider&&this.mediaAudioCurrent(slider,'volume'))slider.focus?.({preventScroll:true});
    });
    this.shadowRoot.addEventListener('pointerup',event=>this.finishRemotePress(event));
    this.shadowRoot.addEventListener('pointercancel',()=>this.cancelRemotePress());
    this.shadowRoot.addEventListener('pointermove',event=>{
      const press=this._remotePress;
      if(press?.state==='down'&&event.pointerId===press.pointer&&
        Math.hypot(event.clientX-press.x,event.clientY-press.y)>12)this.cancelRemotePress();
    });
    this.shadowRoot.addEventListener('pointerout',event=>{
      const press=this._remotePress;
      if(press?.state==='down'&&event.pointerId===press.pointer&&
        !press.element.contains?.(event.relatedTarget))this.cancelRemotePress();
    });
    this.shadowRoot.addEventListener('contextmenu',event=>{
      if(event.target?.closest?.('[data-native-hold="true"]'))event.preventDefault();
    });
    this.shadowRoot.addEventListener('change',event=>{this.onControlChange(event);this.onOptionValue(event);this.onWholeHomeInput(event);});
    this.shadowRoot.addEventListener('input',event=>{this.onOptionValue(event);this.onWholeHomeInput(event);});
    this.shadowRoot.addEventListener('toggle',event=>this.onToggle(event),true);
  }
  setConfig(config={}) { this.config={...(config||{})}; this._lastSignature=''; this.render(); }
  connectedCallback() {
    window.addEventListener('popstate',this._onLocation);window.addEventListener('location-changed',this._onLocation);
    window.addEventListener('blur',this._onRemoteBlur);
    if(typeof document!=='undefined')document.addEventListener('visibilitychange',this._onRemoteBlur);
    this.render();
  }
  disconnectedCallback() {
    this.cancelRemotePress();
    window.removeEventListener('blur',this._onRemoteBlur);
    if(typeof document!=='undefined')document.removeEventListener('visibilitychange',this._onRemoteBlur);
    window.removeEventListener('popstate',this._onLocation);
    window.removeEventListener('location-changed',this._onLocation);
    if(this._optionsStep||this._optionsBusy)void this.cancelOptions();
  }
  set hass(hass) {
    const sameUser=!!this._hass&&this._hass.user?.id===hass?.user?.id&&
      this._hass.user?.is_admin===hass?.user?.is_admin;
    this._hass=hass;
    if(!hass?.user?.is_admin){this._diagnosticExport=null;++this._diagnosticEpoch;}
    if(!hass?.user?.is_admin&&(this._optionsStep||this._optionsBusy)){
      void this.cancelOptions();
    }else this.render(sameUser);
  }
  t(key){return rhiMmText(this._hass,key);}
  getCardSize() {return 12;}
  getGridOptions() {return {columns:12,rows:12,min_rows:5};}
  currentRoute() {
    try {
      const url=new URL(window.location.href);
      return {view:RHI_MM_VIEWS.includes(url.searchParams.get('multimedia_view'))?url.searchParams.get('multimedia_view'):(this.config.default_view||'overview'),
        room:url.searchParams.get('multimedia_room')||'',
        floor:url.searchParams.get('multimedia_floor')||''};
    } catch (_) {return {view:this.config.default_view||'overview',room:'',floor:''};}
  }
  navigate(view,room='',floor) {
    if (!RHI_MM_VIEWS.includes(view)) return;
    this.cancelRemotePress();
    this._destinationSelection=null;
    this._diagnosticExport=null;++this._diagnosticEpoch;
    const url=new URL(window.location.href);
    url.searchParams.set('multimedia_view',view);
    if(room)url.searchParams.set('multimedia_room',room);else url.searchParams.delete('multimedia_room');
    if (floor !== undefined) {
      if(floor)url.searchParams.set('multimedia_floor',floor);
      else url.searchParams.delete('multimedia_floor');
    }
    window.history.pushState(null,'',url.pathname+url.search+url.hash);
    this._lastSignature='';this.render();
  }
  onToggle(event){
    const el=event.target?.closest?.('details[data-persist]');if(!el)return;
    const key=el.getAttribute('data-persist');
    if(el.open)this._expanded.add(key);else this._expanded.delete(key);
    // Primary remote is open by default; the explicit collapsed preference
    // must survive native telemetry just like the other disclosure choices.
    if(el.matches?.('.mm-cockpit-remote-fold')){
      if(el.open)this._expanded.delete(key+':collapsed');
      else this._expanded.add(key+':collapsed');
    }
  }
  async onClick(event) {
    const diagnostic=event.target?.closest?.('[data-mm-diagnostic-export]');
    if(diagnostic){
      event.preventDefault();if(!this._hass?.user?.is_admin)return;
      const roomId=diagnostic.getAttribute('data-mm-diagnostic-export')||'';
      const epoch=++this._diagnosticEpoch;
      this._diagnosticExport={roomId,busy:true};this._optionRefresh();
      try{
        const result=await rhiMmDiagnosticExport(this._hass,roomId);
        if(epoch!==this._diagnosticEpoch||!this._hass?.user?.is_admin||this.currentRoute().view!=='diagnostics')return;
        this._diagnosticExport={roomId,text:JSON.stringify(result,null,2)};
      }catch(_){if(epoch===this._diagnosticEpoch)this._diagnosticExport={roomId,error:true};}
      if(epoch===this._diagnosticEpoch)this._optionRefresh();return;
    }
    const clipboard=event.target?.closest?.('[data-mm-copy],[data-mm-paste]');
    if(clipboard){
      event.preventDefault();
      if(!this._hass?.user?.is_admin||this._optionsBusy)return;
      const request=++this._clipboardRequest;
      const clipboardEpoch=this._optionsEpoch,diagnosticEpoch=this._diagnosticEpoch;
      const userId=this._hass.user.id,step=this._optionsStep;
      const kind=clipboard.getAttribute('data-mm-copy');
      const fieldSelector=kind==='diagnostics'?'[data-mm-diagnostics-text]':'[data-wh-raw],textarea[data-mm-option-field="yaml_text"]';
      const field=this.shadowRoot?.querySelector?.(fieldSelector);
      const beforePaste=field?.value;
      const status=clipboard.parentElement?.querySelector?.('[data-mm-clipboard-status]');
      const fallback=kind==='issues'?clipboard.closest?.('[role="alert"]')?.querySelector?.('[data-mm-copy-fallback]'):null;
      // Clipboard prompts are asynchronous. Do not overwrite a newer draft,
      // refocus a detached editor, or expose fallback text after navigation.
      const current=()=>request===this._clipboardRequest&&this._hass?.user?.is_admin&&
        this._hass.user.id===userId&&!this._optionsBusy&&this._optionsEpoch===clipboardEpoch&&
        this._diagnosticEpoch===diagnosticEpoch&&this._optionsStep===step&&
        clipboard.isConnected!==false&&(kind==='issues'||this.shadowRoot?.querySelector?.(fieldSelector)===field);
      const tell=value=>{if(current()&&status)status.textContent=value;};
      if(kind){
        const value=kind==='issues'?fallback?.value:field?.value;
        if(typeof value!=='string'||!value){tell(this.t('clipboard_empty_copy'));return;}
        try{
          if(!globalThis.navigator?.clipboard?.writeText)throw Error('Clipboard unavailable');
          await globalThis.navigator.clipboard.writeText(value);
          tell(this.t('clipboard_copied'));
        }catch(_){
          if(!current())return;
          if(kind==='issues'){
            if(fallback){fallback.hidden=false;fallback.focus();fallback.select();}
          }else{field?.focus();field?.select();}
          tell(this.t('clipboard_unavailable'));
        }
      }else if(field){
        try{
          if(!globalThis.navigator?.clipboard?.readText)throw Error('Clipboard unavailable');
          const value=await globalThis.navigator.clipboard.readText();
          if(!current()||field.value!==beforePaste)return;
          if(!value){tell(this.t('clipboard_empty'));return;}
          field.value=value;
          if(this._optionsStep?.step_id==='complete_setup'&&this._wholeHome){
            this._wholeHome.rawDraft=value;this._wholeHome.editableDraft='';this._wholeHome.dirty=true;
          }else{this._optionsData.yaml_text=value;this._optionsDirty=true;}
          field.focus();tell(this.t('clipboard_pasted'));
        }catch(_){if(current()){field.focus();tell(this.t('clipboard_manual_paste'));}}
      }
      return;
    }
    const context=event.target?.closest?.('[data-context-tab]');
    if(context){const value=context.getAttribute('data-context-tab');this._contextSelections.set(this._contextScope,value);this._contextKey='';this._lastSignature='';this.render();return;}
    const refresh=event.target?.closest?.('[data-context-refresh]');
    if(refresh){this._planSummary=null;this._planRequest++;this._planPending=false;this._planToken=null;this.render();return;}
    const destination=event.target?.closest?.('[data-notification-destination]');
    if(destination){
      const endpoint=destination.getAttribute('data-notification-destination');
      this._destinationSelection=endpoint||null;
      this._contextKey='';this.render();
      return;
    }
    // A recovery link only selects the exact logical room/device editor.
    // It never changes Foundation binding or performs a native device write.
    const openSettings=event.target?.closest?.('[data-mm-settings-open]');
    if(openSettings){
      event.preventDefault();
      const category=openSettings.getAttribute('data-mm-settings-open');
      if(['locations','devices','activities'].includes(category)){
        if(this.hasUnsavedOptions()){
          this._optionsError=this.t('whole_home_leave_warning');this._optionRefresh();return;
        }
        if(this._optionsStep||this._optionsBusy)await this.cancelOptions();
        const room=openSettings.getAttribute('data-room')||'';
        const key=openSettings.getAttribute('data-device')||'';
        const activity=openSettings.getAttribute('data-activity')||'';
        if(category==='devices'&&room&&key)
          this._settingsSelections.set('devices',room+':'+key);
        if(category==='activities'&&room&&activity)
          this._settingsSelections.set('activities',room+':'+activity);
        this._settingsCategory=category;
        this.navigate('settings',room,
          (rhiMmRooms(this._hass).rooms||[]).find(r=>r.id===room)?.floor_id||'__unassigned__');
        if(this._hass?.user?.is_admin===true&&typeof this._hass.callApi==='function'&&typeof this._hass.callWS==='function')
          await this.openOptions({action:'complete_setup',category:category==='locations'?'rooms':category,room,device:key,activity});
      }
      return;
    }
    const leave=event.target?.closest?.('[data-mm-leave-action]');
    if(leave){
      event.preventDefault();
      const choice=leave.getAttribute('data-mm-leave-action');
      if(choice==='keep'){
        this._pendingNavigation=null;this._optionsError='';
        if(this._wholeHomeFlow&&this._optionsStep?.step_id==='review'){
          // Keep editing means returning to the editable draft, not trapping
          // the user in HA's final confirmation screen.
          this._optionsData.return_to_setup=true;this._optionsData.confirm=false;
          await this.submitOptions();
        }else this._optionRefresh();
      }else if(choice==='discard'&&this._pendingNavigation){
        const target=this._pendingNavigation;
        await this.cancelOptions();
        this.navigate(target.view,target.room,target.floor);
      }else if(choice==='review'&&this._pendingNavigation){
        if(this._optionsBusy)return;
        if(this._optionsStep?.step_id==='complete_setup'&&this._wholeHome){
          this._optionsData.yaml_text=rhiMmWholeWireText(this._wholeHome);
          await this.submitOptions({save:true});
        }else if(this._optionsStep){
          await this.submitOptions({save:true});
        }
      }
      return;
    }
    const reviewBack=event.target?.closest?.('[data-mm-review-back]');
    if(reviewBack&&this._optionsStep){
      const back=this._wholeHomeFlow?'return_to_setup':'return_to_yaml';
      if(this._wholeHomeFlow||(this._optionsStep.data_schema||[]).some(field=>field.name===back)){
        if(this._optionsStep.step_id!=='review')this._optionsData=rhiMmOptionDefaults(this._optionsStep);
        this._optionsData[back]=true;
        if((this._optionsStep.data_schema||[]).some(field=>field.name==='confirm'))this._optionsData.confirm=false;
        await this.submitOptions();
      }
      return;
    }
    const category=event.target?.closest?.('[data-mm-settings-category]');
    if(category){
      if(this.blockWholeHomeNavigation())return;
      if(this._optionsStep||this._optionsBusy)await this.cancelOptions();
      const chosen=category.getAttribute('data-mm-settings-category');
      if(['locations','devices','activities'].includes(chosen)){
        this._settingsCategory=chosen;this._lastSignature='';this.render();
        if(this._hass?.user?.is_admin===true&&
           typeof this._hass.callApi==='function'&&typeof this._hass.callWS==='function')
          await this.openOptions({action:'complete_setup',category:chosen==='locations'?'rooms':chosen});
      }
      return;
    }
    const settingsPick=event.target?.closest?.('[data-mm-settings-pick]');
    if(settingsPick){
      if(this.blockWholeHomeNavigation())return;
      // A selected object must never silently change beneath an open
      // native Options Flow transaction for a different configuration scope.
      // End the old transaction before showing the newly selected object.
      if(this._optionsStep||this._optionsBusy)await this.cancelOptions();
      const picked=settingsPick.getAttribute('data-mm-settings-pick');
      this._settingsSelections.set(this._settingsCategory,picked);
      // Settings selection and room URL are one object context. Resolve from
      // actual published room IDs, never a label or a guessed key prefix.
      const owner=(rhiMmRooms(this._hass).rooms||[]).find(room=>
        picked===room.id||picked.startsWith(room.id+':'));
      if(owner)this.navigate('settings',owner.id,owner.floor_id||'__unassigned__');
      else{this._lastSignature='';this.render();}
      return;
    }
    const remoteTab=event.target?.closest?.('[data-remote-tab]');
    if(remoteTab){
      this.cancelRemotePress();
      const room=remoteTab.getAttribute('data-room'),device=remoteTab.getAttribute('data-device');
      const tab=remoteTab.getAttribute('data-remote-tab');
      if(['minimal','buttons','numbers','text'].includes(tab)){
        this._remoteTabs.set(room+':'+device,tab);
        this._lastSignature='';this.render();
      }
      return;
    }
    const focus=event.target?.closest?.('[data-remote-focus]');
    if(focus){
      this.cancelRemotePress();
      const id=focus.getAttribute('data-room'),key=focus.getAttribute('data-remote-focus');
      const route=this.currentRoute(),room=rhiMmRooms(this._hass).rooms?.find(r=>r.id===id);
      if(['rooms','overview'].includes(route.view)&&room&&(!route.room||route.room===room.id)&&room.devices.some(d=>d.key===key)){
        const active=room.activities.find(a=>a.id===room.activity_id&&a.active);
        this._remoteSelections.set(room.id+':'+(active?.id||'manual'),key);
        this._lastSignature='';this.render();
      }
      return;
    }
    const floor=event.target?.closest?.('[data-floor]');
    if(floor){event.preventDefault();const target={view:'overview',room:'',floor:floor.getAttribute('data-floor')||''};if(this.hasUnsavedOptions()){this._pendingNavigation=target;this._optionRefresh();return;}if(this._optionsStep)await this.cancelOptions();this.navigate(target.view,target.room,target.floor);return;}
    const stopBlocked=event.target?.closest?.('[data-mm-stop-blocked-room]');
    if(stopBlocked){
      event.preventDefault();
      const blocked=this.configurationBlocker(this._optionsStep);
      if(!stopBlocked.disabled&&blocked?.intent&&
          blocked.room.id===stopBlocked.getAttribute('data-mm-stop-blocked-room')&&
          blocked.intent.data.expected_activity===stopBlocked.getAttribute('data-activity')){
        await this.executeIntent(blocked.room.id,blocked.intent,blocked.contract);
      }
      return;
    }
    const wholeAction=event.target?.closest?.('[data-wh-action]');
    if(wholeAction&&this._optionsStep?.step_id==='complete_setup'&&this._wholeHome){
      event.preventDefault();
      const action=wholeAction.getAttribute('data-wh-action');
      if(action==='test_saved_wol'){
        const draft=this._wholeHome;
        const {device,ownerMode}=rhiMmWholeCurrent(draft);
        const asset=ownerMode?draft.deviceDetail:device?rhiMmAssetId(device):'';
        const entityId=draft.savedWolTests?.[asset];
        const state=this._hass?.states?.[entityId];
        if(wholeAction.disabled||this._wakeTest?.busy||this.hasUnsavedOptions()||draft.rawDraft!=null||
           this._hass?.user?.is_admin!==true||asset!==wholeAction.getAttribute('data-wh-id')||
           device?.wol_enabled===false||device?.power_mode==='passive'||
           device?.power_on?.action!=='wake_on_lan.send_magic_packet'||!/^button\.[a-z0-9_]+$/.test(entityId||'')||
           !state||state.state==='unavailable'||typeof this._hass.callService!=='function')return;
        const request={entityId,busy:true,error:'',previous:state.attributes?.submitted_at||null};
        this._wakeTest=request;this._optionRefresh();
        try{
          // Existing HA Button owns the exact saved policy, locks, permission
          // checks and bounded native observation. No direct magic packet here.
          await this._hass.callService('button','press',{entity_id:entityId});
        }catch(err){request.error=String(err?.message||this.t('setup_flow_failed'));}
        finally{request.busy=false;this._optionRefresh();}
        return;
      }else if(action==='open_expert'){
        if(!this.hasUnsavedOptions())await this.openOptions({action:'yaml'});
        return;
      }else if(action==='device_option'){
        const name=wholeAction.getAttribute('data-wh-id');
        const asset=wholeAction.getAttribute('data-wh-asset')||'';
        if(!this._wholeHome.deviceContract?.actions?.includes(name))return;
        if(!this.hasUnsavedOptions()){
          await this.openOptions({action:name,asset});return;
        }
        if(!(this._optionsStep.data_schema||[]).some(field=>field.name==='specialist_device')){
          this._optionsError=this.t('setup_flow_changed');this._optionRefresh();return;
        }
        this._optionsData.yaml_text=rhiMmWholeWireText(this._wholeHome);
        await this.submitOptions({specialist:name,asset});
      }else if(action==='specialist'){
        const name=wholeAction.getAttribute('data-wh-id');
        // A clean workspace can open the same native object form directly.
        // Never discard a dirty home draft to register an independent device.
        if(name==='dell_add'&&!this.hasUnsavedOptions()){
          await this.openOptions({action:'dell_add'});return;
        }
        if(!(this._optionsStep.data_schema||[]).some(field=>field.name==='specialist_action')){
          this._optionsError=this.t('setup_flow_changed');this._optionRefresh();return;
        }
        this._optionsData.yaml_text=rhiMmWholeWireText(this._wholeHome);
        await this.submitOptions({specialist:name});
      }else if(['capture_new','capture_update','capture_refresh'].includes(action)){
        if(this._wholeHome.rawDraft!=null)return;
        const capture=action==='capture_refresh'?{refresh:true}:rhiMmWholeCaptureRequest(this._wholeHome,action==='capture_update');
        if(!capture||!(this._optionsStep.data_schema||[]).some(field=>field.name==='capture_request')){
          this._optionsError=this.t('setup_flow_changed');this._optionRefresh();return;
        }
        this._optionsData.yaml_text=rhiMmWholeWireText(this._wholeHome);
        await this.submitOptions({visual:true,capture});
      }else if(action==='review'||action==='review_yaml'){
        this._optionsData.yaml_text=rhiMmWholeWireText(this._wholeHome);
        await this.submitOptions({save:action==='review',visual:action==='review_yaml'});
      }else{
        const id=action==='apply_json'
          ?this.shadowRoot?.querySelector?.('[data-wh-raw]')?.value||''
          :wholeAction.getAttribute('data-wh-id')||'';
        const changed=rhiMmWholeAction(this._wholeHome,action,id,
          wholeAction.getAttribute('data-phase')||'',
          Number(wholeAction.getAttribute('data-index')));
        if(['focus_issue','edit_import'].includes(action)&&changed){
          this.navigate('settings',this._wholeHome.room,'');
          if(action==='focus_issue'){
            const route=/\.(steps|stop_steps)\[(\d+)\]\.candidates$/.exec(id);
            const key=route?'step_value:'+route[1]+':'+route[2]:id.endsWith('.entity')?'device_resolve':id.endsWith('.area_id')?'room_area':null;
            if(key)this.shadowRoot?.querySelector?.(`[data-wh-field='${key}']`)?.focus();
          }
          return;
        }
        if(action==='tab'&&['rooms','devices','activities'].includes(id))
          this._wholeHome.settingsTab=id;
        this._optionRefresh();
      }
      return;
    }
    const option=event.target?.closest?.('[data-mm-option-action]');
    if(option){event.preventDefault();if(!option.disabled)await this.openContextualOptions({
      action:option.getAttribute('data-mm-option-action'),
      room:option.getAttribute('data-mm-option-room')||'',
      activity:option.getAttribute('data-mm-option-activity')||'',
      scope:option.getAttribute('data-mm-option-scope')||'',
      id:option.getAttribute('data-mm-option-id')||'',
      phase:option.getAttribute('data-mm-option-phase')||'',
      operation:option.getAttribute('data-mm-option-operation')||'',
      index:option.hasAttribute('data-mm-option-index')?
        Number(option.getAttribute('data-mm-option-index')):null,
      device:option.getAttribute('data-mm-option-device')||'',
      stepType:option.getAttribute('data-mm-option-type')||'',
      category:option.getAttribute('data-mm-option-category')||''});return;}
    const visualOption=event.target?.closest?.('[data-mm-option-visual]');
    if(visualOption){event.preventDefault();await this.submitOptions({visual:true});return;}
    const submitOption=event.target?.closest?.('[data-mm-option-submit]');
    if(submitOption){event.preventDefault();await this.submitOptions({save:RHI_MM_SAVE_STEPS.has(this._optionsStep?.step_id)});return;}
    const cancelOption=event.target?.closest?.('[data-mm-option-cancel]');
    if(cancelOption){event.preventDefault();await this.cancelOptions();return;}
    const nav=event.target?.closest?.('[data-nav]');
    if(nav){
      event.preventDefault();
      const next=nav.getAttribute('data-nav');
      if(!RHI_MM_VIEWS.includes(next))return;
      const requested=nav.getAttribute('data-room')!=null?
        (nav.getAttribute('data-room')||''):this.currentRoute().room;
      const owner=(rhiMmRooms(this._hass).rooms||[]).find(r=>r.id===requested);
      const room=owner?.id||'';
      const floor=owner?(owner.floor_id||'__unassigned__'):undefined;
      if(next==='settings'&&room&&this.currentRoute().view!=='settings'){
        for(const category of ['locations','devices','activities']){
          const selected=this._settingsSelections.get(category);
          if(selected&&selected!==room&&!selected.startsWith(room+':'))
            this._settingsSelections.delete(category);
        }
      }
      // Settings and Discovery are two object views of ONE native Options
      // Flow. Reuse its flow ID, draft, and full editor; never reopen a writer.
      if(this._wholeHomeFlow&&this._optionsStep&&
         ['settings','discovery'].includes(next)&&
         ['complete_setup','review'].includes(this._optionsStep.step_id)){
        if(this._wholeHome){
          if(this._wholeHome.workspace==='settings'&&
             ['rooms','devices','activities'].includes(this._wholeHome.tab))
            this._wholeHome.settingsTab=this._wholeHome.tab;
          this._wholeHome.workspace=next;
          if(next==='discovery')this._wholeHome.tab='discovery';
          if(next==='settings'&&this._wholeHome.tab==='discovery')
            this._wholeHome.tab=this._wholeHome.settingsTab||'rooms';
        }
        this._pendingNavigation=null;this._optionsError='';
        this.navigate(next,room,floor);return;
      }
      if(this._optionsStep||this._optionsBusy){
        if(this._optionsBusy){
          this._optionsError=this.t('whole_home_busy');
          this._optionRefresh();return;
        }
        if(this.hasUnsavedOptions()){
          this._pendingNavigation={view:next,room,floor};
          this._optionRefresh();return;
        }
      }
      if(this._optionsStep||this._optionsBusy)await this.cancelOptions();
      this.navigate(next,room,floor);
      if(next==='discovery'&&this._hass?.user?.is_admin===true)
        await this.openOptions({action:'complete_setup'});
      else if(next==='settings'&&this._hass?.user?.is_admin===true&&
         typeof this._hass.callApi==='function'&&typeof this._hass.callWS==='function'){
        const category=this._settingsCategory==='locations'?'rooms':this._settingsCategory;
        const selection=this._settingsSelections.get(this._settingsCategory)||'';
        const key=room&&selection.startsWith(room+':')?selection.slice(room.length+1):'';
        await this.openOptions({action:'complete_setup',category,room,
          device:category==='devices'?key:'',activity:category==='activities'?key:''});
      }
      return;}
    const more=event.target?.closest?.('[data-more-info]');
    if(more){event.preventDefault();const entityId=more.getAttribute('data-more-info');
      if(this.nativeMediaLinkCurrent(more,entityId))
        this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}));
      return;}
    const shortcut=event.target?.closest?.('[data-mm-shortcut]');
    if(shortcut&&!shortcut.disabled){
      const room=shortcut.getAttribute('data-room');
      const kind=shortcut.getAttribute('data-mm-shortcut');
      const key=shortcut.getAttribute('data-shortcut-key');
      const contract=rhiMmRooms(this._hass);
      const record=contract.ready?contract.rooms.find(entry=>entry.id===room):null;
      await this.executeIntent(room,rhiMmShortcutIntent(record,kind,key),contract);
      return;
    }
    const sendText=event.target?.closest?.('[data-device-text-submit]');
    if(sendText && !sendText.disabled){
      const room=sendText.getAttribute('data-room'),device=sendText.getAttribute('data-device');
      const inputs=this.shadowRoot?.querySelectorAll?.('[data-device-text]')||[];
      const input=[...inputs].find(el=>this.sameRemoteTextTarget(el,sendText)&&
        el.value.trim()&&this.remoteInputCurrent(el,'remote_text'));
      if(input&&this.remoteInputCurrent(sendText,'remote_text')){
        const value=input.value;
        input.value=''; // Explicit send consumes this transient text; no auto-replay.
        await this.executeDevice(room,device,'remote_text',value,sendText.getAttribute('data-activity')??undefined);
      }
      return;
    }
    const direct=event.target?.closest?.('[data-device-action]');
    if(direct){
      const requested=direct.getAttribute('data-device-action');
      const action=requested==='remote_key'?this.takeRemotePress(direct,event):requested;
      if(action&&!direct.disabled&&(!['remote_key','remote_hold','remote_repeat'].includes(action)||this.remoteInputCurrent(direct))&&
         (direct.getAttribute('data-media-control')!=='true'||this.mediaControlCurrent(direct,action))&&
         (direct.getAttribute('data-media-audio')!=='true'||this.mediaAudioCurrent(direct,action))){
        const raw=direct.getAttribute('data-value');
        await this.executeDevice(direct.getAttribute('data-room'),direct.getAttribute('data-device'),action,
          raw===null?undefined:JSON.parse(raw),direct.getAttribute('data-activity')??undefined);
      }
      return;
    }
    const action=event.target?.closest?.('[data-action]');
    if(!action||action.disabled)return;
    const roomId=action.getAttribute('data-room');
    const service=action.getAttribute('data-action');
    const activity=action.getAttribute('data-activity')||'';
    await this.execute(roomId,service,activity);
  }
  startRemotePress(event){
    if(event.isPrimary===false||event.button!==0)return;
    this._remotePress=null;
    const element=event.target?.closest?.('[data-native-hold="true"]');
    if(!element||element.disabled||!this.remoteInputCurrent(element))return;
    this._remotePress={element,pointer:event.pointerId,time:event.timeStamp,x:event.clientX,y:event.clientY,state:'down'};
  }
  cancelRemotePress(){
    if(this._remotePress)this._remotePress.state='cancelled';
  }
  finishRemotePress(event){
    const press=this._remotePress;
    if(!press||press.pointer!==event.pointerId||press.state!=='down')return;
    if(event.target?.closest?.('[data-native-hold="true"]')!==press.element||
       !this.remoteInputCurrent(press.element)||Math.hypot(event.clientX-press.x,event.clientY-press.y)>12){
      this.cancelRemotePress();return;
    }
    press.state=event.timeStamp-press.time>=500?'held':'short';
  }
  takeRemotePress(element,event){
    const press=this._remotePress;
    this._remotePress=null;
    // Keyboard/screen-reader activation stays discrete; the folded native
    // timed actions below provide equivalent accessible hold/repeat.
    if(!press||press.element!==element||event.detail===0)return 'remote_key';
    if(press.state==='cancelled'||press.state==='down')return null;
    return press.state==='held'?'remote_hold':'remote_key';
  }
  mediaControlCurrent(element,action){
    const context=this.remoteInputContext(element,action);
    if(!context)return false;
    const {room,device}=context;
    return !['interrupted','error'].includes(room.phase)&&
      (room.now_playing?.device_key||room.media_focus?.control_device_key)===device.key;
  }
  mediaAudioCurrent(element,action,contract=null){
    const context=this.remoteInputContext(element,action,contract);
    if(!context)return false;
    const {room,device}=context;
    return room.audio?.device_key===device.key&&!device.external_owner&&
      !device.reserved_by_rooms?.length&&room.control_owner!=='harmony'&&
      !['interrupted','error'].includes(room.phase);
  }
  sameRemoteTextTarget(first,second){
    return ['data-room','data-device','data-native-entity','data-activity']
      .every(key=>first.getAttribute(key)===second.getAttribute(key));
  }
  remoteInputCurrent(element,action,contract=null){
    return !!this.remoteInputContext(element,action,contract);
  }
  remoteInputContext(element,action,contract=null){
    if(element?.isConnected===false||typeof document!=='undefined'&&document.visibilityState==='hidden')return null;
    const route=this.currentRoute(),roomId=element.getAttribute('data-room');
    if(!['overview','rooms'].includes(route.view)||(route.room&&route.room!==roomId))return null;
    const room=(contract||rhiMmRooms(this._hass)).rooms?.find(row=>row.id===roomId);
    const device=room?.devices?.find(row=>row.key===element.getAttribute('data-device'));
    if(!device||device.entity_id!==element.getAttribute('data-native-entity')||
      (room.activity_id||'')!==(element.getAttribute('data-activity')||'')||
      ['starting','stopping'].includes(room.phase)||
      (action&&!(device.foundation_approved===true&&device.controls?.[action]?.enabled===true)))return null;
    return {room,device};
  }
  async onControlChange(event){
    const floor=event.target?.closest?.('[data-floor-select]');
    if(floor){this.navigate('overview','',floor.value);return;}
    const input=event.target?.closest?.('[data-device-input]');
    if(!input||input.disabled||input.value==='')return;
    const action=input.getAttribute('data-device-input');
    if(['remote_hold','remote_repeat'].includes(action)){
      if(!this.remoteInputCurrent(input))return;
      const value=input.value;input.value='';
      await this.executeDevice(input.getAttribute('data-room'),input.getAttribute('data-device'),action,value,input.getAttribute('data-activity')??undefined);
      return;
    }
    if(action==='volume'&&input.getAttribute('data-media-audio')==='true'){
      if(!this.mediaAudioCurrent(input,action)){input.blur?.();this._lastSignature='';this.render();return;}
      const value=Number(input.value);
      input.blur?.();
      await this.executeDevice(input.getAttribute('data-room'),input.getAttribute('data-device'),action,value);
      return;
    }
    if(action==='seek'){
      const roomId=input.getAttribute('data-room'),activity=input.getAttribute('data-activity')||'';
      const route=this.currentRoute();
      if(!['overview','rooms'].includes(route.view)||(route.room&&route.room!==roomId))return;
      input.blur?.();
      await this.executeDevice(roomId,input.getAttribute('data-device'),action,Number(input.value),activity);
      return;
    }
    await this.executeDevice(input.getAttribute('data-room'),input.getAttribute('data-device'),action,action==='volume'?Number(input.value):input.value);
  }
  onWholeHomeInput(event){
    if(this._optionsStep?.step_id!=='complete_setup'||!this._wholeHome)return;
    const raw=event.target?.closest?.('[data-wh-raw]');
    if(raw){this._wholeHome.rawDraft=raw.value;this._wholeHome.editableDraft='';this._wholeHome.dirty=true;return;}
    const element=event.target?.closest?.('[data-wh-field]');
    if(!element)return;
    if(this._wholeHome.rawDraft!=null){this._wholeHome.error='Validate or discard advanced YAML edits before changing GUI fields.';this._optionRefresh();return;}
    const key=element.getAttribute('data-wh-field');
    const value=element.type==='checkbox'?element.checked:element.value;
    const before=this._wholeHome.error;
    const changed=rhiMmWholeChange(this._wholeHome,key,value,element.checked);
    if(changed&&this._wholeHome.validationDetail)this._wholeHome.validationStale=true;
    // Editing is ephemeral until native Review/Save. Avoid re-rendering
    // while typing so the iPad keyboard and field focus remain stable.
    if(event.type==='change'&&(changed||this._wholeHome.error!==before))
      this._optionRefresh();
  }
  onOptionValue(event){
    const el=event.target?.closest?.('[data-mm-option-field]');
    if(!el||!this._optionsStep||this._optionsBusy)return;
    const key=el.getAttribute('data-mm-option-field');
    if(!key)return;
    const before=JSON.stringify(this._optionsData[key]);
    if(el.hasAttribute('data-mm-option-choice')){
      const wanted=el.getAttribute('data-mm-option-choice');
      const values=new Set(Array.isArray(this._optionsData[key])?this._optionsData[key]:[]);
      if(el.checked)values.add(wanted);else values.delete(wanted);
      this._optionsData[key]=[...values];
    }else if(el.type==='checkbox')this._optionsData[key]=!!el.checked;
    else if(el.type==='number')this._optionsData[key]=el.value===''?'':Number(el.value);
    else this._optionsData[key]=el.value;
    if(before!==JSON.stringify(this._optionsData[key]))this._optionsDirty=true;
  }
  hasUnsavedOptions(){return !!(this._optionsBusy||this._optionsDirty||this._wholeHome?.dirty||this._optionsStep?.step_id==='review');}
  _optionRefresh(){this._optionsRevision++;this._lastSignature='';this.render();}
  settingsFlowFailure(error){
    // Only map owned stable error categories. Raw HA/transport error messages
    // may contain private entity identifiers, addresses or authentication data.
    const reason=error?.message;
    const key=reason==='Multimedia admin permission required'?'setup_permission_required':
      reason==='Native HA configuration API unavailable'?'setup_api_unavailable':
      reason==='Multimedia Options Flow unavailable'?'setup_missing_entry':
      reason==='Unexpected Multimedia Options Flow step'||
      reason==='Invalid configuration response'||
      reason==='Unsupported Multimedia settings action'?'setup_flow_changed':
      'setup_flow_failed';
    return this.t(key);
  }
  blockWholeHomeNavigation(){
    if(this.hasUnsavedOptions()||(this._wholeHomeFlow&&this._optionsStep)){
      this._optionsError=this.t('whole_home_leave_warning');
      this._optionRefresh();return true;
    }
    return false;
  }
  leaveDecision(){
    const pending=this._pendingNavigation;
    if(!pending)return '';
    const esc=rhiUxEscape,tab=this.t(pending.view);
    return `<section class="mm-surface mm-leave-decision" role="alertdialog"
      aria-label="${esc(this.t('whole_home_leave_title'))}">
      <b>${esc(this.t('whole_home_leave_title'))}: ${esc(tab)}</b>
      <p>${esc(this.t('whole_home_leave_warning'))}</p>
      <div class="mm-setup-actions">
        <button type="button" data-mm-leave-action="keep">${esc(this.t('whole_home_keep_editing'))}</button>
        <button type="button" data-mm-leave-action="discard">${esc(this.t('whole_home_discard_open'))}: ${esc(tab)}</button>
        <button type="button" data-mm-leave-action="review" ${this._optionsBusy?'disabled':''}>${esc(this.t('whole_home_review_save'))}</button>
      </div></section>`;
  }
  async openContextualOptions(request){
    const {action,room,activity,device,phase,operation,index,stepType}=request;
    const roomEdits=new Set(['add_room','rename_room','remove_room','edit_room']);
    const activityEdits=new Set(['add_activity','quick_edit_activity','edit_activity','activity_devices','remove_activity','guided_activity']);
    const specialistEdits=new Set(['button_mapping','macro_manage','cec_activity','cec_device','harmony_owner','speech_endpoint','tv_wake','script_step','script_defaults']);
    if(!roomEdits.has(action)&&!activityEdits.has(action)&&!specialistEdits.has(action))
      return this.openOptions(request);
    if(this.hasUnsavedOptions()){this._optionsError=this.t('whole_home_leave_warning');this._optionRefresh();return;}
    // The ordinary and specialist entry points now select a context inside
    // the same home draft. The native HA integration still offers its own
    // independent Options Flow for users who prefer that interface.
    this.navigate('settings',room||this.currentRoute().room||'');
    await this.openOptions({action:'complete_setup',room,activity,device});
    if(this._optionsStep?.step_id!=='complete_setup'||!this._wholeHome)return;
    const d=this._wholeHome;
    if(roomEdits.has(action)){d.tab=action==='edit_room'?'devices':'rooms';d.roomDeviceEditor=action==='edit_room';}
    else if(activityEdits.has(action)||activity||['script_step','button_mapping','macro_manage','cec_activity'].includes(action))d.tab='activities';
    else d.tab='rooms';
    d.workspace='settings';d.settingsTab=d.tab;
    rhiMmWholeCurrent(d);
    // Direct removal remains an explicit edit of the draft; final Save
    // presents the destructive confirmation. Never remove an inferred item.
    if(action==='remove_room'&&room===d.room)rhiMmWholeAction(d,'delete_room');
    if(action==='remove_activity'&&room===d.room&&activity===d.activity)rhiMmWholeAction(d,'delete_activity');
    if(action==='script_step'&&room===d.room&&activity===d.activity&&['steps','stop_steps'].includes(phase)){
      const row=d.doc.rooms[room]?.activities?.[activity]?.[phase]?.[index];
      if(['up','down'].includes(operation)&&Number.isInteger(index)&&row&&(!device||row.device===device)&&(!stepType||row.type===stepType))
        rhiMmWholeAction(d,'step_'+operation,'',phase,index);
      // Detailed edit/insert and provider-specific arguments remain the native specialist section.
      if(operation==='edit'&&row&&(!device||row.device===device)&&(!stepType||row.type===stepType)){
        this._optionRefresh();this.shadowRoot.querySelector?.(`[data-wh-field="step_type:${phase}:${index}"]`)?.focus();return;
      }
    }
    this._optionRefresh();
    if(specialistEdits.has(action)&&!['script_defaults','script_step'].includes(action)&&
       (this._optionsStep.data_schema||[]).some(field=>field.name==='specialist_action')){
      this._optionsData.yaml_text=rhiMmWholeWireText(d);
      await this.submitOptions({specialist:action});
    }else if(action==='script_step'&&!['up','down','edit'].includes(operation)&&
       (this._optionsStep.data_schema||[]).some(field=>field.name==='specialist_action')){
      this._optionsData.yaml_text=rhiMmWholeWireText(d);
      await this.submitOptions({specialist:'script_step'});
    }
  }
  async openOptions({action,room='',activity='',scope='',id='',
    phase='',operation='',index=null,device='',stepType='',asset='',category=''}) {
    if(!this._hass?.user?.is_admin||this._optionsBusy)return;
    if(this.hasUnsavedOptions()){this._optionsError=this.t('whole_home_leave_warning');this._optionRefresh();return;}
    const oldStep=this._optionsStep;
    const wholeHome=action==='complete_setup';
    const epoch=++this._optionsEpoch;
    this._optionsStep=null;this._optionsData={};this._optionsDirty=false;this._optionsError='';
    this._optionsNotice='';this._optionsBusy=true;this._optionRefresh();
    try{
      if(oldStep)await rhiMmOptionsCancel(this._hass,oldStep);
      if(epoch!==this._optionsEpoch)return;
      // Reuse HA's installed integration translations. Fail safely to generic
      // field labels on old/offline frontend clients.
      if(typeof this._hass.loadBackendTranslation==='function'){
        try{await this._hass.loadBackendTranslation('options','rhi_multimedia');}catch(_){}
      }
      if(epoch!==this._optionsEpoch)return;
      const step=await rhiMmOptionsBegin(this._hass,{
        action,room,activity,scope,id,phase,operation,index,device,stepType,asset});
      if(epoch!==this._optionsEpoch){
        await rhiMmOptionsCancel(this._hass,step);
        return;
      }
      if(step?.type!=='form'){
        await rhiMmOptionsCancel(this._hass,step);
        throw new Error('Invalid configuration response');
      }
      this._wholeHomeFlow=wholeHome;
      this._optionsStep=step;this._optionsData=rhiMmOptionDefaults(step);
      this._wholeHome=step.step_id==='complete_setup'?rhiMmWholeFromStep(step):null;
      if(this._wholeHome){
        this._wholeHome.workspace=this.currentRoute().view==='discovery'?'discovery':'settings';
        const selectedCategory=['devices','rooms','activities'].includes(category)?category:'rooms';
        this._wholeHome.tab=this._wholeHome.workspace==='discovery'?'discovery':selectedCategory;
        this._wholeHome.settingsTab=selectedCategory;
      }
      // Contextual Device Settings reuses the single Options Flow draft.
      if(this._wholeHome&&room&&this._wholeHome.doc.rooms[room]){
        this._wholeHome.room=room;this._wholeHome.bulkRoom=room;
        this._wholeHome.tab=this._wholeHome.workspace==='discovery'?'discovery':activity?'activities':device?'devices':this._wholeHome.settingsTab;
        this._wholeHome.settingsTab=this._wholeHome.tab;
        if(activity&&this._wholeHome.doc.rooms[room].activities?.[activity])this._wholeHome.activity=activity;
        if(device&&this._wholeHome.doc.rooms[room].devices?.[device]){
          this._wholeHome.device=device;
          const linked=this._wholeHome.doc.rooms[room].devices[device];
          const assetId=rhiMmAssetId(linked);
          this._wholeHome.roomDeviceEditor=!this._wholeHome.deviceContract||!this._wholeHome.deviceCatalog?.[assetId];
          if(!this._wholeHome.roomDeviceEditor)this._wholeHome.deviceDetail=assetId;
        }
      }
    }catch(error){
      if(epoch===this._optionsEpoch){this._wholeHomeFlow=false;this._optionsError=this.settingsFlowFailure(error);}
    }finally{
      if(epoch===this._optionsEpoch){this._optionsBusy=false;this._optionRefresh();}
    }
  }
  async submitOptions({save=false,visual=false,specialist='',capture=null,asset=''}={}){
    const step=this._optionsStep;
    if(!step||this._optionsBusy||!this._hass?.user?.is_admin)return;
    if(!(step.data_schema||[]).every(rhiMmOptionSupported)){
      this._optionsError=this.t('setup_field_unsupported');this._optionRefresh();return;
    }
    const epoch=++this._optionsEpoch;
    this._optionsBusy=true;this._optionsError='';this._optionRefresh();
    try{
      const payload={...this._optionsData};
      if(step.step_id==='yaml')delete payload.mode; // Server derives document scope.
      if(save&&step.step_id==='review'&&['true','false'].includes(step.description_placeholders?.explicit_confirmation))payload.confirm=true;
      if((step.data_schema||[]).some(field=>field.name==='visual_edit'))payload.visual_edit=visual;
      if((step.data_schema||[]).some(field=>field.name==='capture_request'))
        payload.capture_request=capture?JSON.stringify(capture):'';
      if((step.data_schema||[]).some(field=>field.name==='specialist_action')){
        payload.specialist_action=specialist;
        payload.specialist_room=specialist?this._wholeHome?.room||'':'';
        payload.specialist_activity=specialist?this._wholeHome?.activity||'':'';
        if((step.data_schema||[]).some(field=>field.name==='specialist_device'))payload.specialist_device=specialist?asset:'';
      }
      let response=await rhiMmOptionsAdvance(this._hass,step,payload);
      if(epoch!==this._optionsEpoch)return;
      // A user Save may finish an ordinary edit in one interaction, but
      // never bypass a backend-declared sensitive/unknown confirmation.
      if(save&&step.step_id!=='review'&&response?.type==='form'&&response.step_id==='review'&&
         !response.errors?.base&&response.description_placeholders?.explicit_confirmation==='false'&&
         (response.data_schema||[]).some(field=>field.name==='confirm')&&
         (response.data_schema||[]).every(field=>['confirm','return_to_setup','return_to_yaml'].includes(field.name))){
        this._optionsStep=response;this._optionsData=rhiMmOptionDefaults(response);
        response=await rhiMmOptionsAdvance(this._hass,response,{...this._optionsData,confirm:true});
        if(epoch!==this._optionsEpoch)return;
      }
      if(response?.type==='create_entry'){
        this._optionsStep=null;this._optionsData={};this._optionsDirty=false;this._wholeHomeFlow=false;this._wholeHome=null;
        this._optionsNotice=this.t('setup_saved');
        if(this._pendingNavigation){
          const destination=this._pendingNavigation;
          this._pendingNavigation=null;
          this.navigate(destination.view,destination.room,destination.floor);
        }
      }else if(response?.type==='form'){
        this._optionsStep=response;
        if(response.step_id!==step.step_id){this._optionsData=rhiMmOptionDefaults(response);this._optionsDirty=true;}
        if(response.step_id==='complete_setup'&&this._wholeHome){
          const reason=this.optionError(response,response.errors?.base)||'';
          const detail=response.description_placeholders?.validation_detail||'';
          this._wholeHome.validationDetail=detail;
          this._wholeHome.validationIssues=JSON.parse(response.description_placeholders?.validation_issues_json||'[]');
          this._wholeHome.validationStale=false;
          this._wholeHome.error=detail||reason;
          this._wholeHome.editableDraft=response.description_placeholders?.editable_draft_json||'';
          if(this._wholeHome.editableDraft&&this._wholeHome.rawDraft!=null){
            // Backend parsed the exact submitted document, including missing bindings.
            // Keep one semantic draft, not a second raw editor requiring conversion.
            const parsed=JSON.parse(this._wholeHome.editableDraft);
            rhiMmWholeInstall(this._wholeHome,parsed,this._wholeHome.deviceCatalog);this._wholeHome.rawDraft=null;this._wholeHome.editableDraft='';
            rhiMmWholeCurrent(this._wholeHome);
          }else if(!response.errors?.base&&(step.step_id!=='complete_setup'||visual)){
            const normalized=rhiMmWholeFromStep(response);
            // Refresh native evidence too: specialist edits may alter the
            // available choices, but the active room and category stay put.
            for(const key of ['doc','areas','floors','areaFloors','sources','computerIO','captureCandidates','logicalDevices','proposedRooms','proposalExceptions','deviceCatalog','deviceContract','canonicalWire'])
              this._wholeHome[key]=normalized[key];
            this._wholeHome.rawDraft=null;
            if(capture?.refresh===true){
              this._wholeHome.captureRoom=undefined;
            }else this._wholeHome.dirty=true;
            if(capture&&response.description_placeholders?.captured_activity){
              this._wholeHome.room=capture.room;
              this._wholeHome.activity=response.description_placeholders.captured_activity;
              this._wholeHome.tab='activities';
              if(!capture.activity)this._wholeHome.newActivity='';
              this._wholeHome.captureDevices=[];
            }
            rhiMmWholeCurrent(this._wholeHome);
          }
        }
        else if(response.step_id==='complete_setup'){
          this._wholeHome=rhiMmWholeFromStep(response);
          this._wholeHomeFlow=true;
          this._wholeHome.workspace='settings';
          this._wholeHome.tab=this._wholeHome.localScope?this._wholeHome.tab:'rooms';
          this._wholeHome.settingsTab=this._wholeHome.tab;
          rhiMmWholeCurrent(this._wholeHome);
          this._wholeHome.dirty=true;
          if(response.errors?.base){
            this._wholeHome.validationDetail=response.description_placeholders?.validation_detail||'';
            this._wholeHome.error=this._wholeHome.validationDetail||this.optionError(response,response.errors.base);
          }
        }
      }else{
        // A rejected or expired flow must not silently drop locally edited text.
        // Keep the displayed draft available for copy and explicit cancellation.
        this._optionsError=this.t('setup_flow_failed');
      }
    }catch(error){
      if(epoch===this._optionsEpoch)this._optionsError=this.settingsFlowFailure(error);
    }finally{
      if(epoch===this._optionsEpoch){this._optionsBusy=false;this._optionRefresh();}
    }
  }
  async cancelOptions(){
    const step=this._optionsStep;
    ++this._optionsEpoch;
    this._optionsStep=null;this._optionsData={};this._optionsDirty=false;this._optionsBusy=false;this._wholeHomeFlow=false;
    this._wholeHome=null;this._pendingNavigation=null;
    this._optionsError='';this._optionsNotice='';this._optionRefresh();
    if(step){try{await rhiMmOptionsCancel(this._hass,step);}catch(_){}}
  }
  optionError(step,code){
    if(!code)return '';
    return this._hass?.localize?.(`component.rhi_multimedia.options.error.${code}`,
      step?.description_placeholders||{})||String(code).replaceAll('_',' ');
  }
  optionLabel(step,field){
    const key=`component.rhi_multimedia.options.step.${step.step_id}.data.${field.name}`;
    const localized=this._hass?.localize?.(key,step.description_placeholders||{});
    if(localized)return localized;
    if(step.step_id==='activity_device_order'&&/^device_\d+$/.test(field.name))
      return this.t('startup_position')+' '+(Number(field.name.slice(7))+1);
    if(field.name.startsWith('route_'))return this.t('routes')+': '+field.name.slice(6).replaceAll('_',' ');
    return field.name.replaceAll('_',' ');
  }
  optionInput(step,field){
    const escape=rhiUxEscape;
    const key=field.name,value=this._optionsData[key],disabled=this._optionsBusy?'disabled':'';
    const label=escape(this.optionLabel(step,field));
    const attr=`data-mm-option-field="${escape(key)}" ${disabled}`;
    const pairs=rhiMmOptionPairs(field);
    const multiple=field.selector?.select?.multiple===true;
    const error=step.errors?.[key]?escape(this.optionError(step,step.errors[key])):'';
    if(!rhiMmOptionSupported(field))return `<p class="mm-room-error">${label}: ${this.t('setup_field_unsupported')}</p>`;
    let control;
    if(multiple){
      const selected=new Set(Array.isArray(value)?value:[]);
      control=`<fieldset class="mm-option-multiple"><legend>${label}</legend>
        ${pairs.map(([item,title])=>`<label><input type="checkbox" ${attr}
          data-mm-option-choice="${escape(item)}" ${selected.has(item)?'checked':''}/>
          ${escape(title)}</label>`).join('')}</fieldset>`;
      return `<div class="mm-option-field">${control}${error?`<small class="mm-room-error">${error}</small>`:''}</div>`;
    }
    if(field.selector?.text?.multiline===true){
      control=`<textarea ${attr} rows="12" spellcheck="false"
        class="mm-option-yaml" aria-label="${label}">${escape(value??'')}</textarea>`;
    }else if(field.type==='select'||field.selector?.select){
      control=`<select ${attr}>${pairs.map(([item,title])=>
        `<option value="${escape(item)}" ${value===item?'selected':''}>${escape(title)}</option>`).join('')}</select>`;
    }else if(field.type==='boolean'||field.selector?.boolean){
      control=`<input type="checkbox" ${attr} ${value===true?'checked':''}/>`;
    }else{
      const numeric=['integer','float'].includes(field.type)||!!field.selector?.number;
      control=`<input type="${numeric?'number':'text'}" ${attr}
        ${field.type==='integer'?'step="1"':numeric?'step="any"':''}
        value="${escape(value??'')}"/>`;
    }
    return `<label class="mm-option-field">${label}${control}${error?`<small class="mm-room-error">${error}</small>`:''}</label>`;
  }
  configurationBlocker(step){
    if(!this._hass?.user?.is_admin||step?.errors?.base!=='stop_room_before_edit')return null;
    let context;
    try{context=JSON.parse(step.description_placeholders?.blocked_room_json||'null');}catch(_){return null;}
    if(!context||typeof context.room!=='string'||typeof context.expected_activity!=='string')return null;
    const contract=rhiMmRooms(this._hass);
    const room=contract.ready?contract.rooms.find(r=>r.id===context.room):null;
    if(!room)return null;
    const intent=(room.activity_id||'')===context.expected_activity?
      rhiMmIntent(room,'stop_activity'):null;
    return {room,intent,contract};
  }
  configurationStopAction(step){
    const blocker=this.configurationBlocker(step);
    if(!blocker)return '';
    const {room,intent}=blocker,e=rhiUxEscape;
    const pending=this._feedback.get(room.id)?.state==='pending';
    return `<div class="mm-wh-step-actions">
      ${intent?`<button type="button" data-mm-stop-blocked-room="${e(room.id)}"
        data-activity="${e(intent.data.expected_activity)}" ${pending?'disabled':''}>
        ${e(this.t('stop'))} · ${e(room.name)}</button>`:''}
      <small>${e(this.t('config_retry_save'))}</small>${this.feedback(room.id)}</div>`;
  }
  savedWakeEvidence(entityId){
    const state=this._hass?.states?.[entityId];
    const request=this._wakeTest?.entityId===entityId?this._wakeTest:null;
    const attrs=state?.attributes||{};
    const awaiting=!!request&&!request.busy&&!request.error&&request.previous===(attrs.submitted_at||null);
    return {available:!!state&&state.state!=='unavailable'&&typeof this._hass?.callService==='function',
      busy:this._wakeTest?.busy===true,error:request?.error||'',awaiting,
      result:attrs.result,before:attrs.native_before,after:attrs.native_after_submit,
      at:attrs.submitted_at,quality:attrs.native_readback_quality};
  }
  renderCompleteSetup(step){
    if(!this._wholeHome){
      try{this._wholeHome=rhiMmWholeFromStep(step);}
      catch(_){return `<p class='mm-room-error'>${this.t('setup_flow_failed')}</p>`;}
    }
    return `${this._optionsError?`<p class="mm-room-error" role="alert">${rhiUxEscape(this._optionsError)}</p>`:''}
      ${this.leaveDecision()}${rhiMmWholeRender(this._wholeHome,key=>this.t(key),rhiUxEscape,this.configurationStopAction(step),id=>this.savedWakeEvidence(id),this._expanded)}`;
  }
  renderOptionsEditor(){
    // HA's actual administrator permission remains authoritative on every
    // render. Never expose an in-flight form after role revocation.
    if(!this._hass?.user?.is_admin)return '';
    const escape=rhiUxEscape,step=this._optionsStep;
    if(step?.step_id==='complete_setup')return this.renderCompleteSetup(step);
    if(!step&&!this._optionsBusy&&!this._optionsError&&!this._optionsNotice)return '';
    const errors=step?.errors||{};
    const detail=step?.description_placeholders?.validation_detail||'';
    const base=detail|| (errors.base?this.optionError(step,errors.base):this._optionsError);
    const label=step?.step_id?
      this._hass?.localize?.(`component.rhi_multimedia.options.step.${step.step_id}.title`,
        step.description_placeholders||{}):null;
    const description=step?.step_id?
      this._hass?.localize?.(`component.rhi_multimedia.options.step.${step.step_id}.description`,
        step.description_placeholders||{}):null;
    const unsupported=!!step&&!(step.data_schema||[]).every(rhiMmOptionSupported);
    const nativeReview=step?.step_id==='review'&&typeof step.description_placeholders?.change_summary==='string';
    const guidance=nativeReview?step.description_placeholders.change_summary:errors.base&&['yaml','device_edit'].includes(step?.step_id)?this.t('settings_correct_draft'):description||step?.description_placeholders?.note;
    const stageTitle=step?.step_id==='activity_devices'?this.t('choose_devices'):
      step?.step_id==='activity_device_order'?this.t('tune_actions'):null;
    return `${this.leaveDecision()}<section class="mm-surface mm-options-editor" aria-live="polite" data-mm-flow-editor>
      ${this._wholeHomeFlow&&step?.step_id!=='review'&&step?.step_id!=='dell_display'&&!step?.step_id?.startsWith('device_')?`<p class='mm-wh-draft'>${escape(this._wholeHome?.doc?.rooms?.[this._wholeHome?.room]?.name||'Multimedia')} · ${escape(this._wholeHome?.doc?.rooms?.[this._wholeHome?.room]?.activities?.[this._wholeHome?.activity]?.name||'Settings')}</p>`:''}
      <h3>${escape(stageTitle||label||this.t('setup_editor'))}</h3>
      ${this._optionsDirty?`<span class='mm-wh-draft'>${escape(this.t('settings_unsaved'))}</span>`:''}
      ${guidance?`<p class="mm-options-description">${escape(guidance)}</p>`:''}
      ${nativeReview&&step.description_placeholders?.native_preview?`<details class="mm-selectable"><summary>${escape(this.t('settings_native_details'))}</summary><p style="white-space:pre-wrap">${escape(step.description_placeholders.native_preview)}</p></details>`:''}
      ${base?`<div role="alert" class="mm-room-error mm-selectable"><p style="white-space:pre-wrap">${escape(base)}</p><button type="button" data-mm-copy="issues">${rhiUxEscape(this.t('copy_issues'))}</button><span data-mm-clipboard-status role="status"></span><textarea readonly hidden data-mm-copy-fallback aria-label="${rhiUxEscape(this.t('copy_issues_manual'))}" rows="6">${escape(base)}</textarea></div>`:''}
      ${this.configurationStopAction(step)}
      ${this._optionsNotice?`<p role="status">${escape(this._optionsNotice)}</p>`:''}
      ${step?.type==='form'?`<div class="mm-option-fields">
        ${(step.data_schema||[]).filter(field=>!['visual_edit','return_to_yaml'].includes(field.name)&&!(step.step_id==='yaml'&&field.name==='mode')&&!(this._wholeHomeFlow&&field.name==='return_to_setup')&&!(nativeReview&&field.name==='confirm'))
          .map(field=>this.optionInput(step,field)).join('')}</div>`:''}
      ${['yaml','device_edit'].includes(step?.step_id)?`<div class="mm-setup-actions"><button type="button" data-mm-copy="yaml">${rhiUxEscape(this.t('copy_yaml'))}</button><button type="button" data-mm-paste="yaml">${rhiUxEscape(this.t('paste_yaml'))}</button><span data-mm-clipboard-status role="status"></span></div>`:''}
      <div class="mm-setup-actions">
        ${step?.step_id==='yaml'&&(step.data_schema||[]).some(field=>field.name==='visual_edit')?`<button type='button' data-mm-option-visual ${this._optionsBusy?'disabled':''}>${this.t('expert_visual')}</button>`:''}
        ${step&&(this._wholeHomeFlow&&(step.step_id==='review'||(step.data_schema||[]).some(field=>field.name==='return_to_setup'))||step.step_id==='review'&&(step.data_schema||[]).some(field=>field.name==='return_to_yaml'))?
          `<button type='button' data-mm-review-back>${this.t('whole_home_back')}</button>`:''}
        ${step?`<button type="button" data-mm-option-submit ${this._optionsBusy||unsupported?'disabled':''}>${this._wholeHomeFlow&&step.step_id!=='review'&&RHI_MM_SAVE_STEPS.has(step.step_id)?this.t('settings_apply_draft'):RHI_MM_SAVE_STEPS.has(step.step_id)?this.t('settings_save'):this.t('setup_continue')}</button>`:''}
        ${step?`<button type="button" data-mm-option-cancel>${this._wholeHomeFlow&&step.step_id!=='review'?this.t('settings_cancel_draft'):this.t('setup_cancel')}</button>`:''}
        ${!step&&this._optionsError===this.t('setup_missing_entry')?`<a href="/config/integrations/integration/rhi_multimedia">${this.t('setup_manage')}</a>`:''}
      </div></section>`;
  }
  async executeDevice(roomId,key,action,value,expectedActivity){
    const contract=rhiMmRooms(this._hass);
    const room=contract.ready?contract.rooms.find(row=>row.id===roomId):null;
    return this.executeIntent(roomId,rhiMmDeviceIntent(room,key,action,value,expectedActivity),contract);
  }
  async execute(roomId,service,activity) {
    const contract=rhiMmRooms(this._hass);
    const room=contract.ready?contract.rooms.find(row=>row.id===roomId):null;
    return this.executeIntent(roomId,rhiMmIntent(room,service,activity),contract);
  }
  async executeIntent(roomId,intent,contract){
    if(!intent){
      this._feedback.set(roomId,{state:'error',message:this.t('action_unavailable')});
      this._lastSignature='';this.render();return;
    }
    const pending={state:'pending',message:this.t('waiting')};
    this._feedback.set(roomId,pending);
    this._lastSignature='';this.render();
    let feedback;
    try{
      const result=await rhiMmExecute(this._hass,intent);
      feedback=result.result==='confirmed'?{state:'ok',message:this.t(intent.data?.action==='harmony_activity'?'harmony_confirmed':'confirmed')}:
        result.result==='submitted'?{state:'attention',message:this.t('submitted')}:
        result.result==='failed'?{state:'error',message:result.error||this.t('failed')}:
        result.result==='cancelled'?{state:'attention',message:this.t('cancelled')}:
        {state:'attention',message:this.t('result_unknown')};
    }catch(e){feedback={state:'error',message:String(e?.message||e)};}
    // Each room owns its latest request. An older completion must not replace
    // the result of a newer action, nor the result in another room.
    if(this._feedback.get(roomId)!==pending)return;
    this._feedback.set(roomId,feedback);this._lastSignature='';this.render();
  }
  roomProjection() {
    // HA sends immutable state objects on WebSocket updates. Reuse only
    // actual timestamped room rows with unchanged object identity/version.
    // Untimestamped or replaced rows, including removals, are projected afresh.
    const rows=rhiMmRoomCandidates(this._hass);
    const previous=this._roomProjection;
    const reusable=previous&&rows.length===previous.rows.length&&
      rows.every(([id,state],i)=>typeof state.last_updated==='string'&&
        previous.rows[i][0]===id&&previous.rows[i][1]===state&&previous.rows[i][2]===state.last_updated);
    if(reusable)return previous;
    const contract=rhiMmRooms(this._hass,rows);
    const model=rhiMmPresentation(contract);
    return this._roomProjection={rows:rows.map(([id,state])=>[id,state,state.last_updated]),contract,model,
      signature:JSON.stringify([model.ready,model.rooms,model.unavailable,model.backendVersion])};
  }
  render(preserveRemoteText=false) {
    if(!this.shadowRoot||!this._hass)return;
    const route=this.currentRoute();this._view=route.view;this._room=route.room;this._floor=route.floor||'';
    const {contract,model,signature}=this.roomProjection();
    const editing=!!this._optionsStep;
    const activeInput=this.shadowRoot.activeElement;
    // A native media/volume state refresh must not close the resident's
    // keyboard. Defer replacing the focused field only while its exact
    // room/activity/device and text capability remain current. Explicit
    // navigation, send and other user actions still render immediately.
    if(preserveRemoteText&&activeInput?.matches?.('[data-device-text]')&&
       this.remoteInputCurrent(activeInput,'remote_text',contract))return;
    // If focus moved to Send (or another control), preserve the one unsent
    // DOM value across telemetry only; never retain it in a store or history.
    const textFields=preserveRemoteText?[...(this.shadowRoot.querySelectorAll?.('[data-device-text]')||[])]
      .filter(el=>el.value&&this.remoteInputCurrent(el,'remote_text',contract)):[];
    const unsent=textFields.length===1?textFields[0]:null;
    const unsentValue=unsent?.value;
    if(preserveRemoteText&&activeInput?.matches?.('[data-media-audio="true"][data-device-input="volume"]')&&
       this.mediaAudioCurrent(activeInput,'volume',contract))return;
    if(preserveRemoteText&&activeInput?.matches?.('[data-device-input="seek"]')&&['overview','rooms'].includes(route.view)){
      const selected=model.rooms.find(r=>r.id===activeInput.getAttribute('data-room'));
      if(selected&&(!route.room||route.room===selected.id)&&
          (selected.activity_id||'')===(activeInput.getAttribute('data-activity')||'')&&
          selected.now_playing?.device_key===activeInput.getAttribute('data-device')&&
          selected.devices?.find(d=>d.key===selected.now_playing.device_key)?.controls?.seek?.enabled)return;
    }
    if(route.view==='diagnostics'&&this._hass.user?.is_admin&&this._diagnosticExport?.roomId===route.room&&this.shadowRoot.activeElement?.matches?.('[data-mm-diagnostics-text]'))return;
    const wakeSignature=editing&&!this.hasUnsavedOptions()&&this._wholeHome?Object.values(this._wholeHome.savedWolTests||{}).map(id=>this.savedWakeEvidence(id)):null;
    const fingerprint=JSON.stringify([editing?'editing':signature,wakeSignature,
      route.view,route.room,route.floor,[...this._feedback],this._settingsCategory,
      [...this._settingsSelections],[...this._remoteTabs],
      this._optionsRevision,this._hass.user?.id,this._hass.user?.is_admin,this._hass.locale?.language||this._hass.language]);
    // Keep independently mounted Core cards connected when media state changes.
    // Only replace the domain page, not the shared contextual editor.
    if(this._lastSignature!==fingerprint){
      this._lastSignature=fingerprint;
      const activeModule=['settings','activities','devices'].includes(route.view)?'settings':
        route.view==='discovery'?'discovery':
        ['insights','diagnostics'].includes(route.view)?'insights':'overview';
      const shell=rhiUxDomainShell({product:'Home Intelligence',domain:'MULTIMEDIA',
        modules:MM_MODULES.map(m=>({...m,label:m.id==='discovery'?'Discovery':this.t(m.id)})),activeModule,activeItem:''});
      const page=this.renderPage(model,route.view,route.room);
      const footer=rhiUxTechnicalFooter({product:'RHI Multimedia',uxVersion:RHI_MM_UX_VERSION,backendVersion:model.ready?model.backendVersion:this.t('not_published'),issue:!model.ready?this.t('backend_unavailable'):((model.summary.attention_rooms||model.unavailable)?this.t('attention'):this.t('ready')),severity:!model.ready?'warning':(model.summary.attention_rooms||model.unavailable)?'warning':''});
      if(!this.shadowRoot.querySelector?.('[data-mm-page]')){
        this.shadowRoot.innerHTML=`<style>${RHI_MM_CORE_CSS}\n${RHI_MM_DOMAIN_CSS}</style><ha-card><div class="mm-shell"><div data-mm-shell>${shell}</div><div data-mm-page>${page}</div><div data-mm-context></div><div data-mm-footer>${footer}</div></div></ha-card>`;
        this._contextKey='';
      }else{
        this.shadowRoot.querySelector('[data-mm-shell]').innerHTML=shell;
        this.shadowRoot.querySelector('[data-mm-page]').innerHTML=page;
        this.shadowRoot.querySelector('[data-mm-footer]').innerHTML=footer;
      }
      if(unsent){
        const replacement=[...(this.shadowRoot.querySelectorAll?.('[data-device-text]')||[])]
          .find(el=>this.sameRemoteTextTarget(el,unsent)&&this.remoteInputCurrent(el,'remote_text',contract));
        if(replacement)replacement.value=unsentValue;
      }
    }
    // Use the exact same Core scope on Overview and Activities. A room
    // drill-down narrows it; Devices/Diagnostics carry no implicit context.
    const focused=route.view==='overview'?this.overviewSelection(model).room:null;
    const ids=model.ready&&route.view==='overview'?(focused?[focused.id]:[]):
      model.ready&&route.view==='activities'?model.rooms.map(r=>r.id):
      model.ready&&route.view==='rooms'&&model.rooms.length?(route.room?model.rooms.filter(r=>r.id===route.room).map(r=>r.id):[model.rooms[0].id]):[];
    this.renderContext(ids,contract);
  }
  renderContext(ids,contract=rhiMmRooms(this._hass)){
    const host=this.shadowRoot.querySelector?.('[data-mm-context]');
    if(!host)return;
    const roomRows=contract.rooms||[];
    const current=this.currentRoute();
    const scopedRows=current.view==='devices'?roomRows:roomRows.filter(r=>ids.includes(r.id));
    const allowedDestinations=scopedRows.flatMap(r=>r.devices)
      .filter(d=>d.foundation_approved)
      .flatMap(d=>d.notification_destinations||[]);
    const destination=allowedDestinations.find(d=>d.endpoint_id===this._destinationSelection);
    if(this._destinationSelection&&!destination)this._destinationSelection=null;
    if(destination&&this._hass.user?.is_admin&&this._hass.services?.rhi_notifications?.get_rules){
      const key=JSON.stringify(['destination',destination.endpoint_id,this._hass.user.id,this._hass.locale?.language||this._hass.language]);
      if(this._contextKey!==key){
        this._contextKey=key;this._contextIdentity=key;this._contextCards=[];
        host.innerHTML=`<section class="mm-surface mm-context"><h3>${this.t('notifications')} · ${rhiUxEscape(destination.name)}</h3>
          <button type="button" class="mm-link" data-notification-destination="">${this.t('collapse')}</button>
          <div data-mm-destination></div></section>`;
        this.mountCoreCard(host.querySelector('[data-mm-destination]'),{
          tag:'rhi-notifications-card',config:{destination_endpoint_id:destination.endpoint_id,embedded:true}},{});
      }
      for(const card of this._contextCards)card.hass=this._hass;
      return;
    }
    const specs=rhiMmContextSpecs(this._hass,ids);
    const scope=JSON.stringify([...ids].sort());
    const selected=this._contextSelections.get(scope)||'';
    const tab=specs.some(s=>s.id===selected)?selected:'';
    const identity=JSON.stringify([scope,this._hass.user?.id,this._hass.user?.is_admin,specs.some(s=>s.id==='planning')]);
    const key=JSON.stringify([identity,tab,specs.map(s=>[s.id,!!customElements.get(s.tag),s.config.read_only]),this._hass.locale?.language||this._hass.language]);
    if(this._contextKey!==key){
      const newScope=this._contextIdentity!==identity;
      this._contextIdentity=identity;
      this._contextScope=scope;this._contextKey=key;this._contextCards=[];
      if(newScope){this._planSummary=null;this._planRequest++;this._planPending=false;this._planToken=null;}
      if(!specs.length){host.replaceChildren();return;}
      const labels=Object.fromEntries(['events','notifications','planning'].map(key=>[key,this.t(key)]));
      host.innerHTML=`<section class="mm-surface mm-context"><div class="mm-context-toolbar">
        <h3>${this.t('context')}</h3><div class="mm-context-summary" role="group" aria-label="${this.t('context')}">
        ${specs.map(spec=>`<button type="button" data-context-tab="${spec.id}" aria-expanded="${tab===spec.id}">${labels[spec.id]}</button>`).join('')}
        ${tab?'<button type="button" data-context-tab="" class="mm-link">'+this.t('collapse')+'</button>':''}</div></div>
        ${specs.some(spec=>spec.id==='planning')?`<div class="mm-context-due" data-mm-summary="planning"></div>`:''}
        ${tab==='planning'?'<button type="button" class="mm-link" data-context-refresh>'+this.t('refresh')+'</button>':''}
        ${tab?'<div data-mm-expanded></div>':''}</section>`;
      if(tab)this.mountCoreCard(host.querySelector('[data-mm-expanded]'),specs.find(s=>s.id===tab),{});
    }
    for(const card of this._contextCards)card.hass=this._hass;
    const plan=specs.find(s=>s.id==='planning');
    if(plan)this.updatePlanningSummary(host,plan,scope);
  }
  mountCoreCard(host,spec,options){
    if(!host||!spec)return;
    if(!customElements.get(spec.tag)){host.textContent=this.t('shared_unavailable');return;}
    try{
      const card=document.createElement(spec.tag);card.setConfig({type:'custom:'+spec.tag,...spec.config,...options});
      card.hass=this._hass;host.replaceChildren(card);this._contextCards.push(card);
    }catch(e){host.textContent=this.t('shared_unavailable');}
  }
  updatePlanningSummary(host,spec,scope){
    const el=host.querySelector('[data-mm-summary="planning"]');if(!el)return;
    const render=()=>{
      const p=this._planSummary,expanded=this._contextSelections.get(scope)==='planning';
      // Show a real due item at a glance. Unknown/empty evidence remains
      // explicit in the chosen Core Planning view, not a permanent empty card.
      el.textContent=p?.status==='due'?
        p.title+' · '+(p.overdue?this.t('overdue')+' · ':'')+(p.kind==='deadline'?this.t('deadline')+' · ':'')+rhiMmSiteDateTime(this._hass,p.at):
        expanded?(!p?this.t('loading'):p.status==='empty'?this.t('no_upcoming'):this.t('plan_unknown')):'';
    };
    render();
    const token=this._planSummary?.watch?this._hass.states?.[this._planSummary.watch]?.last_updated:null;
    if(this._planPending||(this._planSummary&&this._planToken===token))return;
    this._planPending=true;const request=++this._planRequest;
    rhiMmPlanningSummary(this._hass,spec.config).catch(()=>({status:'unknown'})).then(result=>{
      if(request!==this._planRequest||scope!==this._contextScope)return;
      this._planPending=false;this._planSummary=result;
      this._planToken=result.watch?this._hass.states?.[result.watch]?.last_updated:null;
      this.renderContext(spec.config.asset_ids);
    });
  }
  hero(view){
    const group=view==='overview'||view==='rooms'?'multimedia':
      view==='settings'||view==='activities'||view==='discovery'?'activities':'insights';
    const hero=rhiUxPageHero({
      title:this.t(view==='overview'?'overview_title':view),
      description:this.t(view==='discovery'?'hero_settings':'hero_'+view),
      image:rhiMmHeroAsset(group),
      imageAlt:this.t('hero_art_'+group),
    });
    // Settings owns the single global YAML action; duplicate hero shortcuts
    // make everyday screens taller and obscure the resident's first action.
    return `<div class="mm-hero-frame">${hero}</div>`;
  }
  unavailable(model){return `<section class="mm-callout mm-attention"><ha-icon icon="mdi:connection"></ha-icon><div><b>${this.t('not_ready')}</b><p>${rhiUxEscape(model.reason)}</p><p>${this.t('setup_help')}</p></div></section>`;}
  feedback(roomId){const feedback=this._feedback.get(roomId);return feedback?rhiUxWriteFeedback(feedback):'';}
  renderPage(model,view,roomId) {
    // A full-house editing session deserves the available iPad canvas, not
    // the marketing hero and separate read-only Settings cards.
    if(['settings','discovery'].includes(view)&&this._optionsStep&&
        this._hass?.user?.is_admin===true)
      return `<section class='mm-page-whole-home'>${this.renderOptionsEditor()}</section>`;
    // The shared domain shell already provides the page identity. Ready
    // resident/configuration pages use that space for the actual task.
    const hero=model.ready&&['overview','rooms','settings','discovery','insights'].includes(view)?
      (view==='overview'||view==='rooms'? `<h2 class="mm-compact-page-title">${rhiUxEscape(this.t(view==='overview'?'overview_title':'rooms'))}</h2>`:''):this.hero(view);
    if(!model.ready){
      // A first-time installer must be able to reach the authoritative
      // Options Flow even before any room sensor exists.
      const firstSetup=view==='settings'&&this._hass?.user?.is_admin?
        this.settings({rooms:[]}):view==='discovery'&&this._hass?.user?.is_admin?
        this.discovery({rooms:[]}):view==='insights'?this.insights({rooms:[]}):
        view==='activities'&&this._hass?.user?.is_admin?
        this.activities({rooms:[]}):'';
      const editor=''; // Editors live exclusively in Settings and its configuration workspaces.
      return rhiUxPageTemplate({hero,content:editor+this.unavailable(model)+firstSetup});
    }
    // Object statuses belong beside the activity/device, not in a duplicate
    // top-level KPI strip occupying the resident's first viewport.
    const status='';
    const content={
      overview:()=>this.overview(model),rooms:()=>this.rooms(model,roomId),activities:()=>this.activities(model),
      settings:()=>this.settings(model),discovery:()=>this.discovery(model),insights:()=>this.insights(model),
      devices:()=>this.devices(model),diagnostics:()=>this.diagnostics(model,roomId),
    }[view]||(()=>this.overview(model));
    // A compact object locator, not another dashboard or repeated status KPI.
    // The object is preserved across operational, configuration and D4 tabs.
    const selectedRoom=model.rooms.find(room=>room.id===roomId);
    const context=selectedRoom&&['settings','discovery','insights','diagnostics','devices','activities'].includes(view)?
      `<nav class="mm-object-context" aria-label="${this.t('room')}">
        <span class="mm-object-context-name"><ha-icon icon="mdi:home-outline"></ha-icon>
          ${rhiUxEscape(selectedRoom.name)}</span>
        <span class="mm-object-context-status">${rhiUxEscape(rhiMmRoomStatus(selectedRoom,this._hass))}</span>
        <button type="button" class="mm-link" data-nav="overview"
          data-room="${rhiUxEscape(selectedRoom.id)}">${this.t('room_control')}</button>
      </nav>`:'';
    const editor=''; // Editors live exclusively in Settings and its configuration workspaces.
    return rhiUxPageTemplate({hero,status,content:context+editor+(model.unavailable?`<p role="status" class="mm-room-error">${this.t('partial_rooms')}</p>`:'')+content(),className:'mm-page'});
  }
  overviewSelection(model){
    // Exact HA floor/area registry values come from the domain backend.
    // A floor filters buttons; selecting a room never sends a command.
    const floors=[...new Map(model.rooms.filter(r=>r.floor_id&&r.floor_name)
      .map(r=>[r.floor_id,r.floor_name])).entries()]
      .sort((a,b)=>a[1].localeCompare(b[1]));
    const hasUnassigned=model.rooms.some(r=>!r.floor_id);
    // Never show the whole house as room buttons when 7+ rooms span floors.
    // Prefer explicit URL selection, then an explicitly selected room, then
    // the most populated native floor. No guessed "Ground Floor" name.
    const validFloor=id=>floors.some(([key])=>key===id)||(id==='__unassigned__'&&hasUnassigned);
    const previous=model.rooms.find(r=>r.id===this._room);
    const firstFloor=[...floors].sort((a,b)=>
      model.rooms.filter(r=>r.floor_id===b[0]).length-
      model.rooms.filter(r=>r.floor_id===a[0]).length||
      a[1].localeCompare(b[1]))[0]?.[0];
    const floor=validFloor(this._floor)?this._floor:
      validFloor(previous?.floor_id)?previous.floor_id:
      previous&&!previous.floor_id?'__unassigned__':
      firstFloor||(hasUnassigned?'__unassigned__':'');
    const visible=floor==='__unassigned__'?model.rooms.filter(r=>!r.floor_id):
      floor?model.rooms.filter(r=>r.floor_id===floor):model.rooms;
    const room=visible.find(r=>r.id===this._room)||visible[0];
    return {floors,hasUnassigned,floor,visible,room};
  }
  overview(model){
    const escape=rhiUxEscape;
    const {floors,hasUnassigned,floor,visible,room}=this.overviewSelection(model);
    const singleGroup=floors.length+Number(hasUnassigned)===1;
    const selector=singleGroup?`<span class="mm-floor-location">${escape(floors[0]?.[1]||this.t('settings_unassigned'))}</span>`:
      `<label class="mm-floor-filter">${this.t('floor_navigation')}
      <select data-floor-select aria-label="${this.t('floor_navigation')}">
        ${floors.map(([id,name])=>`<option value="${escape(id)}" ${floor===id?'selected':''}>${escape(name)}</option>`).join('')}
        ${hasUnassigned?`<option value="__unassigned__" ${floor==='__unassigned__'?'selected':''}>${this.t('settings_unassigned')}</option>`:''}
      </select></label>`;
    const roomButtons=visible.map(r=>`<button type="button" data-nav="overview"
      data-room="${escape(r.id)}" class="${room?.id===r.id?'active':''}"
      aria-pressed="${room?.id===r.id}"><span>${escape(r.name)}</span>
      <small>${escape([r.activity_name,rhiMmRoomStatus(r,this._hass)].filter(Boolean).join(' · '))}</small></button>`).join('');
    if(!room)return `<section class="mm-section mm-overview">
      <div class="mm-floor-room-select">${selector}<div class="mm-floor-room-buttons">${roomButtons}</div></div>
      ${rhiUxState({state:'empty',title:this.t('no_rooms'),detail:this.t('choose_other_floor')})}</section>`;
    return `<section class="mm-section mm-overview">
      <div class="mm-floor-room-select">${selector}<div class="mm-floor-room-buttons" role="group" aria-label="${this.t('room')}">${roomButtons}</div></div>
      ${this.roomCockpit(room)}</section>`;
  }
  roomCockpit(room){
    const escape=rhiUxEscape;
    const activities=[...(room.activities||[])]
      .sort((a,b)=>Number(b.active===true)-Number(a.active===true)||
        Number(b.favorite===true)-Number(a.favorite===true));
    // Activity buttons are direct Start/Switch intents, not a separate
    // Start/Stop mini-form. The native engine remains the only physical writer.
    const current=activities.find(a=>a.id===room.activity_id);
    const focus=current||activities.find(a=>!a.available)||activities[0];
    const activityButtons=activities.map(a=>{
      const selected=a.id===room.activity_id;
      const active=selected&&room.phase==='active'&&a.active===true;
      const status=active?'active':selected&&['starting','stopping'].includes(room.phase)?room.phase:
        selected&&['partial','interrupted','error'].includes(room.phase)?'attention':
        a.available===true?'ready':'unavailable';
      return `<button type='button' class='mm-activity-choice ${active?'active':''}'
        data-action='start_activity' data-room='${escape(room.id)}'
        data-activity='${escape(a.id)}' aria-pressed='${active}'
        ${rhiMmCanRun(room,'start_activity',a.id)?'':'disabled'}
        title='${escape(a.available?'':a.disabled_reason||this.t('unavailable'))}'>
        <ha-icon icon='${rhiMmActivityIcon(a.id)}'></ha-icon>
        <span>${escape(a.name)}${room.room_areas?.[a.room_area]?
          `<small class='mm-activity-room-area'>${escape(room.room_areas[a.room_area])}</small>`:''}
          <small class='mm-activity-inline-state' data-activity-state='${status}'>${escape(this.t(status))}</small></span></button>`;
    }).join('');
    const canStop=rhiMmCanRun(room,'stop_activity');
    const stop=(room.control_owner!=='harmony'||canStop)?`<button type='button'
      class='mm-activity-choice mm-all-off' data-action='stop_activity'
      data-room='${escape(room.id)}' ${canStop?'':'disabled'}
      title='${escape(room.commands?.stop?.reason||'')}'
      aria-label='${this.t('all_off')}'><ha-icon icon='mdi:power'></ha-icon>
      <span>${this.t('all_off')}</span></button>`:'';
    const fix=rhiMmCanRun(room,'recover_activity')?`<button type='button'
      class='mm-activity-repair' data-action='recover_activity' data-room='${escape(room.id)}'>
      <ha-icon icon='mdi:wrench'></ha-icon>${this.t('repair_activity')}</button>`:'';
    const blocked=focus&&!focus.available?focus:null;
    const blockedDevice=blocked?(blocked.device_keys||[]).map(key=>room.devices.find(d=>d.key===key))
      .find(d=>d&&(!d.foundation_approved||!d.available)):null;
    const blockedHelp=blocked?`<p class='mm-room-error'>
      ${escape(blocked.disabled_reason||this.t('unavailable'))}</p>`+
      (blockedDevice&&this._hass?.user?.is_admin===true?
        `<button type='button' class='mm-source-repair' data-mm-settings-open='devices'
          data-room='${escape(room.id)}' data-device='${escape(blockedDevice.key)}'>
          ${this.t('source_repair_action')}</button>`:''):'';
    const focusedDetails=focus?`<details class='mm-activity-plan'
      data-persist='${escape(room.id+':activity:'+focus.id)}'
      ${this._expanded.has(room.id+':activity:'+focus.id)?'open':''}>
      <summary>${this.t('details')} · ${escape(focus.name)}</summary>
      <ol>${(focus.target_state?.targets||[]).map(target=>`<li>
        <strong>${escape(room.devices.find(d=>d.key===target.device_key)?.name||this.t('device_unavailable'))}</strong>
        ${this.t('settings_expected')}: ${escape(Array.isArray(target.expected)?target.expected.join(', '):target.expected??this.t('not_published'))}
        · ${this.t('target_actual')}: ${escape(target.actual??this.t('not_published'))}</li>`).join('')}
      ${(focus.script_steps||[]).map(step=>`<li>
        ${escape(String(step.index))}. ${escape(room.devices.find(d=>d.key===step.device_key)?.name||this.t('device_unavailable'))}
        · ${escape(this.t('script_action_'+step.action))}
        ${step.value!==undefined?' · '+escape(step.value):''}
        ${step.candidates?.length?' · '+escape(step.candidates.join(', ')):''}</li>`).join('')||
        (!focus.target_state?.targets?.length?`<li>${this.t('settings_no_steps')}</li>`:'')}</ol>
      </details>`:'';
    const mediaCoverage=new Map();
    const media=this.roomNowPlaying(room,mediaCoverage);
    const renderDevice=({device:d,related})=>{
      const key=room.id+':device:'+d.key;
      const needsBinding=d.foundation_approved!==true;
      const unavailable=d.available!==true;
      const advanced=['play','pause','stop','previous','next','remote_key','remote_text','sound_mode','join_group','unjoin_group','harmony_activity']
        .some(action=>d.controls?.[action]?.enabled===true);
      const nativeAction=this.nativeMediaPlayerAction(d,room);
      const stateLabel=needsBinding?this.t('media_needs_configuration'):
        unavailable?this.t('device_unavailable'):rhiMmStateLabel(this._hass,d.state);
      const stateTone=needsBinding||unavailable?'attention':
        ['playing','on','buffering'].includes(d.state)?'active':
        ['off','standby','idle','paused'].includes(d.state)?'inactive':'attention';
      return `<div class="mm-cockpit-device ${needsBinding?'mm-device-unbound':''}">
        <div class="mm-cockpit-device-heading">
          <span>${rhiMmDeviceArt(d,this.t('illustrative_device_art'))}
            <b title="${escape(d.name)}">${escape(d.name)}</b></span>
          <small class="mm-cockpit-device-state" data-device-state="${stateTone}">${escape(stateLabel)}${d.foundation_approved&&d.available&&d.source?' · '+escape(d.source):''}</small>
        </div>
        ${needsBinding?
          `<div class="mm-device-native-fallback">${nativeAction}</div>`:
          this.roomDeviceBasicActions(room,d,'all',mediaCoverage)+nativeAction}
        <details class="mm-cockpit-device-details" data-persist="${escape(key)}"
          ${this._expanded.has(key)?'open':''}>
          <summary>${this.t('device_controls')}${related.length?' · '+related.length+' '+this.t('related_native_roles'):''}</summary>
          <div class="mm-cockpit-device-body">
            <small>${escape(rhiMmRoleLabel(this._hass,d.role))} ${d.shared?' · '+this.t('shared_source'):''}</small>
            ${d.product_profile?`<small>${this.t('verified_model')}: ${escape(d.product_profile.manufacturer)} ${escape(d.product_profile.model)}</small>`:''}
            ${d.registered_location?.area_id?`<small>${this.t('native_area')}: ${escape(d.registered_location.area_name||d.registered_location.area_id)}${d.registered_location.area_id!==room.area_id?' · '+this.t('used_in')+': '+escape(room.name):''}</small>`:''}
            ${this.deviceNotificationActions(d)}
            ${d.foundation_approved&&d.available&&d.media_title?
              `<p class="mm-device-nowplaying">${escape(d.media_title)}
                ${d.media_artist?' · '+escape(d.media_artist):''}
                ${d.source?' · '+escape(d.source):''}</p>`:''}
            ${advanced?this.roomManualControls({...room,activities:[],devices:[d]},true,false,'advanced',mediaCoverage):''}
            ${this.productSpecifications(d)}
            ${related.map(role=>`<div class="mm-native-device">
              <b>${escape(role.name)} · ${escape(rhiMmRoleLabel(this._hass,role.role))}</b>
              <small>${escape(role.room_area&&room.room_areas?.[role.room_area]||'')} ${escape(role.foundation_approved?rhiMmStateLabel(this._hass,role.state):this.t('media_needs_configuration'))}</small>
              ${this.nativeMediaPlayerAction(role,room)}
              ${role.foundation_approved?this.roomDeviceBasicActions(room,role)+
                this.roomManualControls({...room,activities:[],devices:[role]},true,false,'advanced'):
                this._hass?.user?.is_admin===true?`<button type="button" class="mm-source-repair"
                  data-mm-settings-open="devices" data-room="${escape(room.id)}"
                  data-device="${escape(role.key)}">${this.t('source_repair_action')}</button>`:''}
            </div>`).join('')}
            ${Object.entries(d.controls||{}).filter(([,cap])=>cap?.enabled===false&&typeof cap.reason==='string')
              .map(([action,cap])=>`<small class="mm-muted">${escape(action)}: ${escape(cap.reason)}</small>`).join('')}
          </div>
        </details>
      </div>`;
    };
    // One optional Room Area groups distinct setups (e.g. Loewe and SIM)
    // without creating another HA Area, room, physical device or controller.
    const roomAreas=Object.entries(room.room_areas||{});
    const deviceGroups=rhiMmRoomDeviceGroups(room);
    const groupedDevices=roomAreas.map(([id,label])=>{
      const members=deviceGroups.filter(({device})=>device.room_area===id);
      return members.length?`<section class='mm-device-room-area'>
        <h4>${escape(label)}</h4>
        <div class='mm-device-area-members'>${members.map(renderDevice).join('')}</div>
      </section>`:'';
    }).join('');
    const ungrouped=deviceGroups.filter(({device})=>!room.room_areas?.[device.room_area]);
    const devices=roomAreas.length?
      groupedDevices+ungrouped.map(renderDevice).join(''):
      deviceGroups.map(renderDevice).join('');
    const unbound=(room.devices||[]).filter(d=>d.foundation_approved!==true);
    const bindingNotice=unbound.length?`<div class="mm-room-binding-notice" role="status">
      <ha-icon icon="mdi:link-variant-off"></ha-icon>
      <span><strong>${unbound.length} ${this.t('devices')}</strong> ·
        ${this.t('media_needs_configuration')}</span>
      ${this._hass?.user?.is_admin===true?
        `<button type="button" class="mm-source-repair"
          data-mm-option-action="complete_setup">${this.t('source_repair_action')}</button>`:''}
    </div>`:'';
    const remote=this.roomFocusedRemote(room,false,mediaCoverage);
    const remoteKey=room.id+':remote';
    const activityFeedback=this.feedback(room.id);
    const showActivities=!!(activities.length||room.activity_id||canStop||fix||room.control_owner==='harmony');
    const hasRoutes=activities.some(a=>a.routes?.length||a.cec_links?.length);
    return `<div class="mm-cockpit${showActivities?'':' mm-cockpit-device-only'}">
        ${showActivities?`<article class="mm-surface mm-cockpit-activities"><h3>${this.t('activities')}</h3>
          ${room.control_owner==='harmony'?`<p class='mm-muted'>${this.t('harmony_scope')}</p>`:''}
          <div class='mm-cockpit-activity-list'>${activityButtons||this.t('no_activities')}${stop}</div>
          <div class='mm-activity-status'><span>${escape(rhiMmRoomStatus(room,this._hass))}
            · ${escape(room.control_owner==='harmony'?(room.harmony_activity||this.t('harmony_unavailable')):(room.activity_name||this.t('no_activity')))}</span>${fix}</div>
          ${blockedHelp}${focusedDetails}

          ${activityFeedback}
        </article>`:''}
        <div class="mm-cockpit-controls">
          ${!showActivities?activityFeedback:''}${media}
          ${remote?`<details class="mm-cockpit-remote-fold" data-persist="${escape(remoteKey)}"
            ${this._expanded.has(remoteKey+':collapsed')?'':'open'}>
            <summary>${this.t('remote_keys')} · ${escape(room.name)}</summary>${remote}</details>`:''}
        </div>
        <article class="mm-surface mm-cockpit-devices"><h3>${this.t('devices')}</h3>
          ${bindingNotice}${devices||this.t('no_devices')}
          ${hasRoutes?`<details data-persist="${escape(room.id+':routes')}" ${this._expanded.has(room.id+':routes')?'open':''}><summary>${this.t('routes')}</summary>${this.roomRoutes(room)}</details>`:''}</article>
      </div>`;
  }

  rooms(model,roomId){
    if(!model.rooms.length)return rhiUxState({title:this.t('no_rooms'),detail:this.t('configure_room')});
    const selected=roomId?model.rooms.find(r=>r.id===roomId):model.rooms[0];
    const escape=rhiUxEscape;
    const picker=`<div class="mm-room-picker" role="group" aria-label="${this.t('room')}">${model.rooms.map(r=>`<button type="button" aria-pressed="${r.id===selected?.id}" class="${r.id===selected?.id?'active':''}" data-nav="rooms" data-room="${escape(r.id)}">${escape(r.name)}<small>${escape(rhiMmRoomStatus(r,this._hass))}</small></button>`).join('')}</div>`;
    if(!selected)return `<section class="mm-section">${picker}${rhiUxState({state:'unavailable',title:this.t('unavailable'),detail:this.t('configure_room')})}</section>`;
    return `<section class="mm-section mm-overview"><div class="mm-heading"><div><h2>${this.t('room_control')}</h2></div></div>
      ${picker}
      <div class="mm-room-location">${escape([selected.floor_name,selected.area_name].filter(Boolean).join(' · '))}</div>
      ${this.roomCockpit(selected)}
      </section>`;
  }
  roomFocusedRemote(room,showHeading=true,mediaCoverage=null){
    // Presentation only: choose within the published activity cast. Multiple
    // equally applicable endpoints require explicit resident selection.
    const active=room.activities.find(a=>a.id===room.activity_id&&a.active);
    const cast=active?new Set(active.device_keys||[]):null;
    if(room.control_owner!=='harmony'&&
       (['starting','stopping','interrupted','error'].includes(room.phase)||
        (room.activity_id&&!active))){
      return `<article class="mm-surface mm-focused-remote" data-remote-room="${rhiUxEscape(room.id)}">
        ${rhiUxState({state:'unavailable',title:this.t('remote_keys'),detail:rhiMmRoomStatus(room,this._hass)})}</article>`;
    }
    const devices=room.devices.filter(d=>d.foundation_approved&&
      Object.keys(d.controls||{}).length&&
      (room.control_owner==='harmony'?d.key===room.harmony_controller:
        !d.external_owner&&(!cast||cast.has(d.key))));
    const navigation=devices.filter(d=>d.controls.remote_key?.enabled||d.controls.remote_text?.enabled);
    const players=navigation.filter(d=>d.role==='player');
    const candidates=navigation.length?navigation:
      devices.filter(d=>Object.entries(d.controls).some(([action,cap])=>cap.enabled&&
        !mediaCoverage?.get(d.key)?.has(action)&&
        ['play','pause','previous','stop','next','harmony_activity','power_on','power_off','computer_shutdown','computer_restart','computer_launch'].includes(action)));
    const selectionKey=room.id+':'+(active?.id||'manual');
    const requested=this._remoteSelections.get(selectionKey);
    const target=candidates.find(d=>d.key===requested)||
      (players.length===1?players[0]:candidates.length===1?candidates[0]:null);
    // One room audio authority shared with the central Media Player. No
    // browser-side receiver/player priority or fallback to another zone.
    const audioTarget=devices.find(d=>d.key===room.audio?.device_key&&
      !d.reserved_by_rooms?.length&&
      ['volume','volume_up','volume_down','mute'].some(action=>d.controls[action]?.enabled===true));
    const e=rhiUxEscape;
    const buttons=candidates.length>1?`<div class="mm-room-picker" role="group" aria-label="${this.t('remote_keys')}">${candidates.map(d=>`<button type="button" data-remote-focus="${e(d.key)}" data-room="${e(room.id)}" aria-pressed="${target?.key===d.key}">${e(d.name)}</button>`).join('')}</div>`:'';
    const primary=target?this.roomManualControls({...room,devices:[target]},true,true,
      room.control_owner!=='harmony'&&audioTarget?.key!==target.key?'primary':'all',mediaCoverage):'';
    const audioPanel=audioTarget&&audioTarget.key!==target?.key?
      this.roomManualControls({...room,devices:[audioTarget]},true,true,'audio',mediaCoverage):'';
    const missing=buttons&&!target&&!primary&&!audioPanel?rhiUxState({state:'unavailable',title:this.t('device_controls'),detail:this.t('select')}):'';
    const shortcutReady=room.phase==='active'&&room.control_owner!=='harmony';
    const mapped=shortcutReady?(active?.button_map||[]).filter(button=>button.enabled===true).map(button=>
      `<button type="button" data-mm-shortcut="press_activity_button"
        data-room="${e(room.id)}" data-shortcut-key="${e(button.button)}"
        title="${e(button.button)} · ${e(room.devices.find(d=>d.key===button.device_key)?.name||this.t('unavailable'))}">
        ${e(this.t('activity_button_'+button.button).startsWith('activity_button_')?
          button.button.replaceAll('_',' '):this.t('activity_button_'+button.button))}</button>`).join(''):'';
    const macros=shortcutReady?(active?.macros||[]).filter(macro=>macro.enabled===true).map(macro=>
      `<button type="button" data-mm-shortcut="run_activity_macro"
        data-room="${e(room.id)}" data-shortcut-key="${e(macro.id)}">${e(macro.name)}</button>`).join(''):'';
    const shortcuts=mapped||macros?`<div class="mm-activity-shortcuts">
        <b>${this.t('settings_activity_shortcuts')}</b>
        <div class="mm-native-buttons">${mapped}${macros}</div>
        </div>`:'';
    if(!primary&&!audioPanel&&!shortcuts&&!buttons)return '';
    return `<article class="mm-surface mm-focused-remote" data-remote-room="${e(room.id)}">
      ${showHeading?'<div class="mm-heading"><h3>'+this.t('remote_keys')+' · '+e(room.name)+'</h3></div>':''}
      ${buttons}${primary}${audioPanel}${shortcuts}${missing}
      </article>`;
  }
  roomNowPlaying(room,coverage=null){
    // The backend owns media_focus and only publishes activity-eligible
    // native playback. This visual never discovers/rebinds an HA player.
    // Keep the central media experience present for HDMI-only and idle rooms.
    const e=rhiUxEscape,reported=room.now_playing||null,focus=room.media_focus||{};
    const player=(room.devices||[]).find(d=>d.key===(reported?.device_key||focus.control_device_key))||null;
    // A stale native playback projection must not outlive its approval or
    // availability. Neither name nor visual can authorize a media source.
    const media=player?.foundation_approved===true&&player?.available===true?reported:null;
    const audio=(room.devices||[]).find(d=>d.key===room.audio?.device_key);
    const active=room.activities?.find(a=>a.id===room.activity_id&&a.active===true);
    const readyAudio=audio?.available===true&&audio?.foundation_approved===true&&!audio.external_owner&&
      !audio.reserved_by_rooms?.length&&room.control_owner!=='harmony'&&
      !['starting','stopping','interrupted','error'].includes(room.phase)&&
      (!room.activity_id||active?.device_keys?.includes(audio.key));
    const audioContext=audio?`data-media-audio="true" data-activity='${e(room.activity_id||'')}' data-native-entity='${e(audio.entity_id||'')}'`:'';
    const covered=(device,action)=>{if(coverage&&device){if(!coverage.has(device.key))coverage.set(device.key,new Set());coverage.get(device.key).add(action);}};
    const enabled=action=>player?.foundation_approved===true&&
      player?.available===true&&!player.external_owner&&!player.reserved_by_rooms?.length&&
      room.control_owner!=='harmony'&&!['starting','stopping','interrupted','error'].includes(room.phase)&&
      player?.controls?.[action]?.enabled===true;
    const action=(name,icon)=>enabled(name)?`<button type='button' class='mm-media-action'
      data-device-action='${name}' data-room='${e(room.id)}' data-device='${e(player.key)}'
      data-media-control="true" data-activity='${e(room.activity_id||'')}' data-native-entity='${e(player.entity_id||'')}'
      aria-label='${e(player.name+' · '+this.t(name))}'>
      <ha-icon icon='${icon}'></ha-icon></button>`:'';
    const artwork=media?rhiMmNativeArtwork(media.picture):'';
    const audioKind=!!media&&(String(media.content_type||'').toLowerCase().includes('music')||
      !!media.artist||!!media.album);
    const validTimeline=!!media&&typeof media.position==='number'&&Number.isFinite(media.position)&&
      typeof media.duration==='number'&&Number.isFinite(media.duration)&&
      media.duration>0&&media.position>=0&&media.position<=media.duration;
    const seekable=validTimeline&&enabled('seek')&&Number.isFinite(player.controls.seek.max_seconds)&&media.duration<=player.controls.seek.max_seconds;
    const progress=validTimeline?`<div class='mm-media-progress'>
      ${seekable?`<input type='range' min='0' max='${media.duration}' step='any' value='${media.position}' data-device-input='seek' data-room='${e(room.id)}' data-device='${e(player.key)}' data-activity='${e(room.activity_id||'')}' aria-label='${e(this.t('seek'))}'/>`:`<progress max='${media.duration}' value='${media.position}' aria-label='${this.t('playback_progress')}'></progress>`}
      <span>${rhiMmPlaybackTime(media.position)} / ${rhiMmPlaybackTime(media.duration)}</span>
    </div>`:'';
    const audioVolume=readyAudio&&audio.controls?.volume?.enabled===true&&
      typeof audio.volume_level==='number'&&Number.isFinite(audio.volume_level)?
      `<label class='mm-media-volume'>${e(audio.name)} · ${this.t('volume')}
        ${Math.round(audio.volume_level*100)}%
        <input type='range' min='0' max='1' step='0.01'
          value='${audio.volume_level}' data-room='${e(room.id)}'
          data-device='${e(audio.key)}' data-device-input='volume' ${audioContext}
          aria-label='${e(audio.name+' · '+this.t('volume'))}'></label>`:'';
    const muted=readyAudio&&audio.controls?.mute?.enabled===true&&
      typeof audio.is_volume_muted==='boolean'?
      `<button type='button' class='mm-media-action' data-device-action='mute'
        data-room='${e(room.id)}' data-device='${e(audio.key)}'
        data-value='${!audio.is_volume_muted}' ${audioContext} aria-label='${e(audio.name+' · '+this.t(audio.is_volume_muted?'unmute':'mute'))}'>
        <ha-icon icon='${audio.is_volume_muted?'mdi:volume-off':'mdi:volume-high'}'></ha-icon>
      </button>`:'';
    const audioSteps=['volume_down','volume_up'].filter(name=>readyAudio&&audio.controls?.[name]?.enabled===true);
    const stepButtons=audioSteps.map(name=>`<button type='button' class='mm-media-action'
      data-device-action='${name}' data-room='${e(room.id)}' data-device='${e(audio.key)}' ${audioContext}
      aria-label='${e(audio.name+' · '+this.t(name))}'>
      <ha-icon icon='${name==='volume_up'?'mdi:volume-plus':'mdi:volume-minus'}'></ha-icon></button>`).join('');
    const playPause=(media?.state||player?.state)==='playing'&&enabled('pause')?action('pause','mdi:pause'):
      enabled('play')?action('play','mdi:play'):action('pause','mdi:pause');
    const graphicAction=artwork&&playPause?playPause:'';
    const transport=action('previous','mdi:skip-previous')+(graphicAction?'':playPause)+action('stop','mdi:stop')+action('next','mdi:skip-next');
    for(const name of ['previous','stop','next'])if(enabled(name))covered(player,name);
    if(playPause){covered(player,'play');covered(player,'pause');}
    if(audioVolume)covered(audio,'volume');
    if(muted)covered(audio,'mute');
    for(const name of audioSteps)covered(audio,name);
    const devices=room.devices||[];
    const selectedActivity=(room.activities||[]).find(a=>a.id===room.activity_id);
    const cast=new Set(selectedActivity?.device_keys||[]);
    // A disabled optional room source cannot make a healthy active HDMI
    // activity look broken. Without an activity, show room-level setup truth.
    const relevant=cast.size?devices.filter(d=>cast.has(d.key)):devices;
    // Native HA More Info owns browse/play, including provider data and permissions.
    // Offer explicit named players before playback, never infer a media catalog.
    const browsePlayers=relevant.filter(d=>this.nativeBrowseAvailable(room,d));
    const focusedBrowse=browsePlayers.find(d=>d.key===player?.key);
    const primaryNative=focusedBrowse?this.nativeMediaPlayerAction(focusedBrowse,room,false,true):
      player?this.nativeMediaPlayerAction(player,room,true):'';
    const otherBrowse=browsePlayers.filter(d=>d!==focusedBrowse);
    const nativePlayer=primaryNative+(otherBrowse.length===1?
      this.nativeMediaPlayerAction(otherBrowse[0],room,false,true):otherBrowse.length>1?
      `<details><summary>${this.t('native_browse')}</summary>${otherBrowse.map(d=>this.nativeMediaPlayerAction(d,room,false,true)).join('')}</details>`:'');
    const observed=devices.filter(d=>d.foundation_approved===true&&d.available===true&&['playing','paused'].includes(d.state)&&d.media_title&&d.key!==player?.key);
    const observedMedia=!media&&observed.length?`<div class='mm-media-observed'><small>${this.t('media_route_unconfirmed')}</small>${observed.map(d=>`<p><b>${e(d.name)}</b> · ${e(d.media_title)} · ${e(rhiMmStateLabel(this._hass,d.state))}</p>`).join('')}</div>`:'';
    const needsApproval=relevant.some(d=>d.foundation_approved===false);
    const unavailable=relevant.some(d=>d.available===false);
    const runnable=enabled('play')||browsePlayers.length>0;
    const independentControl=!!(transport||playPause||browsePlayers.length||audioVolume||stepButtons||muted);
    // A selected activity retains all its published cast restrictions.
    // In independent idle operation an unrelated optional source cannot
    // obscure an actually usable native player. Room/device attention stays.
    const fault=(needsApproval||unavailable)&&
      (!!selectedActivity||!independentControl);
    const idleState=fault?(needsApproval?this.t('media_needs_configuration'):this.t('diag_device_unavailable')):
      runnable?this.t('media_ready'):this.t('no_playback');
    const blocked=!media&&fault;
    const focusLabel=blocked?idleState:
      focus.device_name||player?.name||room.activity_name||idleState;
    const sourceLabel=focus.source||media?.source||player?.source||'';
    const hasPlayback=!!media;
    const stateLabel=hasPlayback?rhiMmStateLabel(this._hass,media.state||player?.state):
      blocked?idleState:focus.kind==='source'?this.t('no_playback'):
      room.activity_name?rhiMmRoomStatus(room,this._hass):idleState;
    return `<article class='mm-surface mm-now-playing ${blocked?'mm-now-playing-blocked':''}' aria-label='${this.t('now_playing')}'>
      <div class='mm-media-head'><h3>${this.t('now_playing')}</h3>
        <span class='mm-media-state'>${e(stateLabel)}</span>
      </div>
      ${artwork?`<div class='mm-media-stage ${audioKind?'mm-media-stage-audio':'mm-media-stage-video'}'>
        <img class='mm-media-backdrop' src='${e(artwork)}'
          alt='' aria-hidden='true' loading='lazy' decoding='async'>
          <img class='mm-media-cover' src='${e(artwork)}'
          alt='${e(media?.title||this.t('media_artwork'))}' loading='lazy' decoding='async'>
          ${graphicAction?`<div class='mm-media-graphic-action'>${graphicAction}</div>`:''}
      </div>`:''}
      <div class='mm-media-copy'>
        <strong>${e(media?.title||focusLabel)}</strong>
        ${media?.artist?`<span>${e(media.artist)}</span>`:''}
        ${media?.album?`<small>${e(media.album)}</small>`:''}
        ${sourceLabel?`<small>${this.t('input')}: ${e(sourceLabel)}</small>`:''}
        ${!hasPlayback?`<small>${e(room.activity_name?
          this.t('media_no_source_metadata'):this.t('no_playback'))}</small>`:''}
      </div>
      ${observedMedia}${progress}
      ${transport?`<div class='mm-media-transport'>${transport}</div>`:''}
      ${audioVolume||muted||stepButtons?`<div class='mm-media-audio'>
        ${audioVolume||`<span class='mm-media-volume'>${e(audio.name)} · ${this.t('volume_unknown')}</span>`}
        ${stepButtons}${muted}</div>`:''}
      ${nativePlayer?`<div class='mm-media-native'>${nativePlayer}</div>`:''}
    </article>`;
  }

  nativeBrowseAvailable(room,device){
    const state=this._hass?.states?.[device?.entity_id];
    // Backend owns native capabilities and room/reservation eligibility.
    // A vanished or newly unavailable native entity cannot open the dialog.
    return device?.native_browse_available===true&&
      /^media_player\.[a-z0-9_]+$/.test(device.entity_id||'')&&
      !!state&&!['unknown','unavailable','off','standby'].includes(state.state);
  }
  nativeMediaLinkCurrent(element,entityId){
    if(element?.isConnected===false||!/^media_player\.[a-z0-9_]+$/.test(entityId||'')||
       !this._hass?.states?.[entityId])return false;
    const roomId=element.getAttribute('data-native-room');
    if(!roomId)return true; // Native settings/discovery links keep native HA ownership.
    const route=this.currentRoute();
    if(!['overview','rooms'].includes(route.view)||(route.room&&route.room!==roomId))return false;
    const room=rhiMmRooms(this._hass).rooms?.find(r=>r.id===roomId);
    const key=element.getAttribute('data-native-device');
    const device=room?.devices?.find(d=>d.key===key);
    if(device?.entity_id!==entityId)return false;
    const activity=element.getAttribute('data-native-activity');
    if(element.getAttribute('data-native-browse')==='true')
      return (room.activity_id||'')===activity&&this.nativeBrowseAvailable(room,device);
    return activity==null||((room.activity_id||'')===activity&&
      (room.now_playing?.device_key||room.media_focus?.control_device_key)===key);
  }

  nativeMediaPlayerAction(device,room=null,playback=false,browse=false){
    // Reuse the actual Home Assistant media-player dialog as Basic does.
    // Never discover a new endpoint from entity names or invent an action.
    const id=device?.entity_id;
    if(typeof id!=='string'||!/^media_player\.[a-z0-9_]+$/.test(id)||
       !this._hass?.states?.[id])return '';
    const e=rhiUxEscape;
    const context=room?` data-native-room="${e(room.id)}" data-native-device="${e(device.key)}"${(playback||browse)?` data-native-activity="${e(room.activity_id||'')}"`:''}${browse?' data-native-browse="true"':''}`:'';
    const label=browse?this.t('native_browse')+' · '+device.name:this.t('native_device');
    return `<button type="button" class="mm-native-media-link" data-more-info="${e(id)}"${context}
      aria-label="${e(device.name+' · '+label)}">
      <ha-icon icon="${browse?'mdi:play-box-multiple-outline':'mdi:open-in-new'}"></ha-icon>${e(label)}</button>`;
  }
  roomDeviceBasicActions(room,device,part='all',mediaCoverage=null){
    // Direct basic controls use the same native capability-checked gateway.
    // Unknown power, source and volume capabilities remain disabled/absent.
    const e=rhiUxEscape,c=device.controls||{};
    const attrs=`data-room="${e(room.id)}" data-device="${e(device.key)}"`;
    const already=mediaCoverage?.get(device.key)||new Set();
    const rendered=new Set();
    const allowed=action=>device.foundation_approved===true&&c[action]?.enabled===true&&!already.has(action);
    const button=(action,label,icon,value)=>{
      if(!allowed(action))return '';
      // PowerOff is just one option in the Harmony selector, not coverage
      // of the other actual activities. Preserve the complete native selector.
      if(action!=='harmony_activity')rendered.add(action);
      return `<button type="button" ${attrs}
      data-device-action="${action}" ${action==='computer_launch'?`data-activity="${e(room.activity_id||'')}"`:''} ${value===undefined?'':`data-value="${e(JSON.stringify(value))}"`}
      aria-label="${e(device.name+' · '+label)}">
      <ha-icon icon="${icon}"></ha-icon>${e(label)}</button>`;
    };
    const harmony=room.harmony_controller===device.key;
    const harmonyOff=harmony&&c.harmony_activity?.options?.includes('PowerOff')?
      button('harmony_activity',this.t('off'),'mdi:power','PowerOff'):'';
    // One obvious HA-like TV power control, not a disappearing pair of icons.
    // Never manufacture a missing native power capability: a blocked button
    // explains the issue and leads admins to the exact device configuration.
    // Any actually offered device power action uses the SAME resident On/Off
    // control. The domain's power gateway chooses verified WoL when configured;
    // the card never exposes a second wake button or bypasses approval.
    const shouldShowPower=!!c.power_on||!!c.power_off||
      !!device.entity_id?.startsWith('media_player.')||
      device.role==='display'||device.concept==='display';
    const off=['off','standby','unknown','unavailable','not_home'].includes(device.state);
    const powerAction=off?'power_on':'power_off';
    const powerLabel=this.t(off?'on':'off');
    const powerReady=allowed(powerAction);
    const powerReason=!device.foundation_approved?this.t('power_not_approved'):
      c[powerAction]?.reason||this.t('power_not_supported');
    const normalPower=shouldShowPower?`<div class='mm-device-power-row'>
      <button type='button' class='mm-device-power ${powerReady?'':'blocked'}'
        ${attrs} ${powerReady?`data-device-action='${powerAction}'`:'disabled'}
        aria-label='${e(device.name+' · '+powerLabel)}'
        title='${e(powerReady?device.state:powerReason)}'>
        <ha-icon icon='${off?'mdi:power':'mdi:power-off'}'></ha-icon>
        <span>${powerLabel}</span></button>
      ${!powerReady?`<small class='mm-device-power-reason'>${e(powerReason)}</small>
        ${this._hass?.user?.is_admin===true?`<button type='button' class='mm-source-repair'
          data-mm-settings-open='devices' data-room='${e(room.id)}'
          data-device='${e(device.key)}'>${this.t('source_repair_action')}</button>`:''}`:''}
    </div>`:'';
    const computer=device.concept==='network'&&device.role==='computer';
    // WOL only wakes; a network tracker does not implement generic Off.
    const power=part==='details'?'':harmony?harmonyOff:computer&&!off?'':normalPower;
    const pcActions=computer&&part!=='power'?[
      button('computer_launch',this.t('computer_launch')+(device.computer_application?' · '+device.computer_application:''),'mdi:application'),
      button('computer_restart',this.t('computer_restart'),'mdi:restart'),
      button('computer_shutdown',this.t('computer_shutdown'),'mdi:power')
    ].join(''):'';
    const pcObservations=part!=='power'&&computer&&device.foundation_approved===true&&Array.isArray(device.computer_observations)?
      device.computer_observations.filter(row=>['computer_os','computer_session','computer_process'].includes(row.type)).map(row=>
        `<small class="mm-muted">${e(this.t(row.type==='computer_os'?'pc_os_readiness':row.type==='computer_session'?'pc_session_readiness':'pc_application_readiness'))}: ${e(this.t(row.status==='observed'?'target_observed':'pc_readiness_unconfirmed'))}</small>`).join(''):'';
    const sources=Array.isArray(c.source?.options)?c.source.options:[];
    const source=part!=='power'&&allowed('source')&&sources.length?`<label class="mm-device-basic-source">
      ${this.t('input')}<select ${attrs} data-device-input="source"
        aria-label="${e(device.name+' · '+this.t('input'))}"
        ${allowed('source')?'':`disabled title="${e(c.source?.reason||this.t('action_unavailable'))}"`}>
        <option value="" ${sources.includes(device.source)?'':'selected'}>${this.t('select')}</option>
        ${sources.map(value=>`<option value="${e(value)}" ${value===device.source?'selected':''}>${e(value)}</option>`).join('')}
      </select></label>`:'';
    const validLevel=typeof device.volume_level==='number'&&
      Number.isFinite(device.volume_level)&&device.volume_level>=0&&device.volume_level<=1;
    const slider=part!=='power'&&!already.has('volume')&&c.volume?.enabled===true?(validLevel?`<label class="mm-device-basic-volume">
      ${this.t('volume')} · ${Math.round(device.volume_level*100)}%
      <input type="range" min="0" max="1" step="0.01" value="${device.volume_level}"
        ${attrs} data-device-input="volume"
        aria-label="${e(device.name+' · '+this.t('volume'))}"
        ${allowed('volume')?'':`disabled title="${e(c.volume?.reason||this.t('action_unavailable'))}"`}>
      </label>`:`<small>${this.t('volume_unknown')}</small>`):'';
    const volumeButtons=part==='power'?'':(c.volume_down?button('volume_down',this.t('volume_down'),'mdi:volume-minus'):'')+
      (c.volume_up?button('volume_up',this.t('volume_up'),'mdi:volume-plus'):'');
    const mute=part!=='power'&&allowed('mute')&&typeof device.is_volume_muted==='boolean'?
      button('mute',device.is_volume_muted?this.t('unmute'):this.t('mute'),
        device.is_volume_muted?'mdi:volume-high':'mdi:volume-off',!device.is_volume_muted):'';
    const playback=part==='power'?'':(c.play?button('play',this.t('play'),'mdi:play'):'')+
      (c.pause?button('pause',this.t('pause'),'mdi:pause'):'');
    const owners=part!=='details'&&Array.isArray(device.reserved_by_rooms)?
      device.reserved_by_rooms.filter(r=>typeof r.name==='string'&&r.name.trim())
        .map(r=>e(r.name)).join(', '):'';
    if(!owners&&!power&&!source&&!slider&&!volumeButtons&&!mute&&!playback&&!pcActions&&!pcObservations)return '';
    if(mediaCoverage){
      // One state-aware On/Off switch represents both opposite actions.
      // No covered action is removed from the native dialog or gateway.
      if(power&&powerReady&&!harmony){rendered.add('power_on');rendered.add('power_off');}
      if(source)rendered.add('source');
      if(slider&&validLevel&&allowed('volume'))rendered.add('volume');
      if(rendered.size)mediaCoverage.set(device.key,new Set([...already,...rendered]));
    }
    return `<div class="mm-device-basic" role="group"
      aria-label="${e(device.name+' · '+this.t('device_basic_actions'))}">
      ${owners?`<small class="mm-device-reservation">${this.t('reserved_by')}: ${owners}</small>`:''}
      ${power?`<div class="mm-device-basic-buttons">${power}</div>`:''}
      ${pcObservations}
      ${pcActions?`<div class="mm-device-basic-buttons">${pcActions}</div>`:''}
      ${source}
      ${slider||volumeButtons||mute?`<div class="mm-device-basic-audio">
        ${slider}<div class="mm-device-basic-buttons">${volumeButtons}${mute}</div>
      </div>`:''}
      ${playback?`<div class="mm-device-basic-buttons">${playback}</div>`:''}
    </div>`;
  }
  roomManualControls(room,quick=false,focused=false,part='all',mediaCoverage=null){
    const labels=Object.fromEntries(Object.entries({power_on:'on',power_off:'off',volume_down:'volume_down',volume_up:'volume_up',play:'play',pause:'pause',stop:'stop',previous:'previous',next:'next',source:'input',sound_mode:'sound_mode',volume:'volume',mute:'mute',join_group:'add_player',unjoin_group:'leave_group',harmony_activity:'harmony_activity'}).map(([action,key])=>[action,this.t(key)]));
    const escape=rhiUxEscape;
    const devices=room.devices.filter(d=>Object.keys(d.controls||{}).length);
    const quickKeys=new Set([room.harmony_controller,room.audio?.device_key,room.now_playing?.device_key,devices.find(d=>d.role==='display')?.key,devices.find(d=>d.role==='player')?.key]);
    if(quick&&!room.activities.length&&devices.length&&!devices.some(d=>quickKeys.has(d.key)))quickKeys.add(devices[0].key);
    if(!devices.length)return '';
    const body=devices.filter(d=>focused||!quick||quickKeys.has(d.key)).map(d=>{
      const c=d.controls, attrs=`data-room="${escape(room.id)}" data-device="${escape(d.key)}"`;
      const disabled=cap=>cap.enabled?'':`disabled title="${escape(cap.reason||this.t('unavailable'))}"`;
      const isCovered=action=>mediaCoverage?.get(d.key)?.has(action)===true;
      const button=(action,label,value)=>c[action]?.enabled===true&&!isCovered(action)?`<button type="button" ${attrs} data-device-action="${action}" ${action==='computer_launch'?`data-activity="${escape(room.activity_id||'')}"`:''} ${value===undefined?'':`data-value="${escape(JSON.stringify(value))}"`} ${disabled(c[action])}>${escape(label)}</button>`:'';
      const options=(action,current)=>!isCovered(action)&&c[action]?.enabled===true&&Array.isArray(c[action].options)&&c[action].options.length?`<label>${labels[action]}<select ${attrs} data-device-input="${action}" ${disabled(c[action])}><option value="">${escape(current||this.t('select'))}</option>${c[action].options.map(v=>`<option value="${escape(v)}" ${v===current?'selected':''}>${escape(c[action].option_labels?.[v]||v)}</option>`).join('')}</select></label>`:'';
      const actions=part==='advanced'?['previous','stop','next']:
        focused?(part==='audio'?['volume_down','volume_up']:['power_on','power_off','previous','play','pause','stop','next',...(part==='all'?['volume_down','volume_up']:[])]):
        quick?['power_on','power_off','play','pause',...(!c.volume?['volume_down','volume_up']:[])]:['power_on','power_off','volume_down','volume_up','previous','play','pause','stop','next'];
      const buttons=actions.map(action=>button(action,labels[action])).join('')+(!quick||focused?['computer_shutdown','computer_restart','computer_launch'].filter(()=>part!=='audio').map(action=>button(action,this.t(action))).join(''):'');
      const volume=part!=='primary'&&part!=='advanced'&&!isCovered('volume')&&c.volume?.enabled===true&&typeof d.volume_level==='number'?`<label>${this.t('volume')} ${Math.round(d.volume_level*100)}%<input type="range" min="0" max="1" step="0.01" value="${d.volume_level}" ${attrs} data-device-input="volume" ${disabled(c.volume)}></label>`:'';
      const mute=part!=='primary'&&part!=='advanced'&&typeof d.is_volume_muted==='boolean'?button('mute',d.is_volume_muted?this.t('unmute'):this.t('mute'),!d.is_volume_muted):'';
      const remote=part!=='audio'&&(c.remote_key?.enabled===true||c.remote_text?.enabled===true)?(()=>{
        // In the combined remote's navigation section, audio belongs to
        // the independent receiver/zone. Keep the explicit per-device native
        // remote intact; never redirect provider key codes to another device.
        const navigationKey=k=>part!=='primary'||!['volumeup','volumedown','volup','voldown','volumemute','mute']
          .includes(String(k).replaceAll('_','').toLowerCase());
        const sections=rhiMmRemoteGroups(c.remote_key?.enabled===true?
          (c.remote_key.options||[]).filter(navigationKey):[]);
        const key=room.id+':'+d.key+':remote';
        const contextAttrs=`data-activity="${escape(room.activity_id||'')}" data-native-entity="${escape(d.entity_id||'')}"`;
        const renderKey=(k,displayLabel)=>{
          if(c.remote_key?.enabled!==true||!c.remote_key.options?.includes(k))return '';
          const name=k.replace(/^DPAD_/,'').toUpperCase();
          const icons={UP:'mdi:chevron-up',DOWN:'mdi:chevron-down',
            LEFT:'mdi:chevron-left',RIGHT:'mdi:chevron-right',
            ENTER:'mdi:checkbox-blank-circle-outline',SELECT:'mdi:checkbox-blank-circle-outline',
            OK:'mdi:checkbox-blank-circle-outline',CENTER:'mdi:checkbox-blank-circle-outline',
            HOME:'mdi:home-outline',BACK:'mdi:arrow-left',MENU:'mdi:menu',
            GUIDE:'mdi:television-guide',INFO:'mdi:information-outline',
            PLAY:'mdi:play',PAUSE:'mdi:pause',MUTE:'mdi:volume-off'};
          const label=typeof displayLabel==='string'?displayLabel:
            ['ENTER','SELECT','OK','CENTER'].includes(name)?'OK':name.replaceAll('_',' ');
          return `<button type="button" class="mm-remote-command" ${attrs} data-device-action="remote_key"
            data-value="${escape(JSON.stringify(k))}" ${contextAttrs}
            ${c.remote_hold?.enabled===true&&c.remote_hold.options?.includes(k)?'data-native-hold="true"':''}
            aria-label="${escape(d.name+' · '+label)}" title="${escape(label+(c.remote_hold?.enabled===true&&c.remote_hold.options?.includes(k)?' · '+this.t('remote_hold_hint'):''))}">
            ${icons[name]&&typeof displayLabel!=='string'?`<ha-icon icon='${icons[name]}'></ha-icon>`:
              `<span>${escape(label)}</span>`}</button>`;
        };
        const main=sections.find(s=>s.name==='navigation');
        const position=k=>{
          const name=(k.startsWith('DPAD_')?k.slice(5):k).toLowerCase();
          return ['up','down','left','right'].includes(name)?name:
            ['enter','select','ok','center'].includes(name)?'ok':'extra';
        };
        const timed=['remote_hold','remote_repeat'].map(action=>{
          const cap=c[action];
          if(cap?.enabled!==true||!Array.isArray(cap.options))return '';
          const keys=cap.options.filter(navigationKey);
          if(!keys.length)return '';
          return `<label>${escape(this.t(action))}<select ${attrs} ${contextAttrs} data-device-input="${action}">
            <option value="">${escape(this.t('select'))}</option>${keys.map(k=>`<option value="${escape(k)}">${escape(k)}</option>`).join('')}</select></label>`;
        }).join('');
        const timedPanel=timed?`<details class="mm-remote-timed"><summary>${escape(this.t('remote_timed_actions'))}</summary>${timed}</details>`:'';
        const directional=(main?.keys||[]).filter(k=>position(k)!=='extra');
        const auxiliary=(main?.keys||[]).filter(k=>position(k)==='extra');
        const navigation=main?`<div class="mm-remote-layout">
          ${directional.length?`<div class="mm-remote-navigation" role="group" aria-label="${this.t('remote_navigation')}">${directional.map(k=>`<span class="mm-remote-key mm-remote-key-${escape(position(k))}">${renderKey(k)}</span>`).join('')}</div>`:''}
          ${auxiliary.length?`<div class="mm-native-buttons mm-remote-auxiliary">${auxiliary.map(renderKey).join('')}</div>`:''}
          </div>`:'';
        const textPanel=c.remote_text?.enabled===true?
          `<div class="mm-remote-text-input"><label>${this.t('remote_text')}
            <input type="text" maxlength="256" data-device-text data-room="${escape(room.id)}"
              data-device="${escape(d.key)}" ${contextAttrs} autocomplete="off"
              placeholder="${this.t('remote_text_placeholder')}"></label>
            <button type="button" data-device-text-submit data-room="${escape(room.id)}"
              data-device="${escape(d.key)}" ${contextAttrs}>${this.t('remote_text_send')}</button></div>`:
          `<p class="mm-muted">${this.t('remote_text_unavailable')}</p>`;
        const extra=sections.filter(s=>s.name!=='navigation').map(section=>{
          const persist=key+':'+section.name;
          return `<details data-persist="${escape(persist)}" ${this._expanded.has(persist)?'open':''}><summary>${this.t('remote_'+section.name)}</summary><div class="mm-native-buttons">${section.keys.map(renderKey).join('')}</div></details>`;
        }).join('');
        if(focused){
          const tabKey=room.id+':'+d.key;
          const chosen=this._remoteTabs.get(tabKey)||(c.remote_key?.enabled===true?'buttons':'text');
          const numbers=sections.find(section=>section.name==='numbers');
          const media=sections.find(section=>section.name==='media');
          const extras=sections.filter(section=>!['navigation','media','numbers'].includes(section.name))
            .map(section=>{
              const persist=key+':'+section.name;
              return `<details data-persist="${escape(persist)}" ${this._expanded.has(persist)?'open':''}>
                <summary>${this.t('remote_'+section.name)}</summary>
                <div class="mm-native-buttons">${section.keys.map(renderKey).join('')}</div></details>`;
            }).join('');
          const tabs=[['minimal',this.t('remote_minimal')],['buttons',this.t('remote_buttons')],
                      ['numbers',this.t('remote_numbers')],['text',this.t('remote_text')]];
          const selector=`<div class="mm-remote-tabs" role="group" aria-label="${this.t('remote_keys')}">
            ${tabs.map(([id,label])=>`<button type="button" data-remote-tab="${id}" data-room="${escape(room.id)}"
              data-device="${escape(d.key)}" aria-pressed="${chosen===id}">${escape(label)}</button>`).join('')}
          </div>`;
          const numericKeys=['1','2','3','4','5','6','7','8','9','0'].filter(k=>numbers?.keys.includes(k));
          const enter=(c.remote_key?.options||[]).find(k=>typeof k==='string'&&k.toLowerCase()==='enter');
          const minimalAux=auxiliary.filter(k=>['home','back','menu','exit'].includes(k.toLowerCase()));
          const minimalMedia=(media?.keys||[]).filter(k=>['channelup','channeldown','channel_up','channel_down',
            'play','pause','media_play','media_pause','media_play_pause','stop','media_stop','media_next','media_previous'].includes(k.toLowerCase()));
          const minimal=directional.length||minimalAux.length||minimalMedia.length?
            `<div class="mm-remote-minimal">
              ${directional.length?`<div class="mm-remote-navigation" role="group" aria-label="${this.t('remote_navigation')}">${directional.map(k=>`<span class="mm-remote-key mm-remote-key-${escape(position(k))}">${renderKey(k)}</span>`).join('')}</div>`:''}
              ${minimalAux.length||minimalMedia.length?`<div class="mm-native-buttons mm-remote-auxiliary">${[...minimalAux,...minimalMedia].map(k=>renderKey(k)).join('')}</div>`:''}
            </div>`:`<p class="mm-muted">${this.t('remote_not_supported')}</p>`;
          const content=chosen==='numbers'?
            (numericKeys.length?`<div class="mm-remote-numbers" role="group" aria-label="${this.t('remote_numbers')}">
              ${['1','2','3','4','5','6','7','8','9','','0','enter'].map((k,i)=>{
                const key=k==='enter'?enter:numericKeys.includes(k)?k:null;
                return key?`<span class="mm-numeric-slot" style="grid-area:${Math.floor(i/3)+1} / ${i%3+1}">${renderKey(key,k==='enter'?this.t('remote_enter'):undefined)}</span>`:'';
              }).join('')}</div>`:
              `<p class="mm-muted">${this.t('remote_not_supported')}</p>`):
            chosen==='text'?textPanel:chosen==='minimal'?minimal:
            `${navigation}${media?`<div class="mm-native-buttons" role="group"
               aria-label="${this.t('remote_media')}">${media.keys.map(renderKey).join('')}</div>`:''}${extras}`;
          return selector+content+(chosen==='buttons'?timedPanel:'');
        }
        return `<details class="mm-remote" data-persist="${escape(key)}" ${this._expanded.has(key)?'open':''}><summary>${this.t('remote_keys')}</summary>${navigation}${extra}${timedPanel}${c.remote_text?.enabled===true?textPanel:''}</details>`;
      })():'';
      const settings=part==='audio'?'':options('harmony_activity',d.current_activity);
      const extras=focused?(part==='audio'?'':remote):quick?
        (part==='advanced'?options('sound_mode',d.sound_mode)+options('join_group',null)+button('unjoin_group',labels.unjoin_group)+remote:
          room.activities.length?'':options('source',d.source)+options('sound_mode',d.sound_mode)+remote):
        options('source',d.source)+options('sound_mode',d.sound_mode)+options('join_group',null)+button('unjoin_group',labels.unjoin_group)+remote;
      const reasons=!quick?Object.entries(c).filter(([,cap])=>!cap.enabled&&cap.reason).map(([action,cap])=>
        `<small>${escape(labels[action]||action)}: ${escape(cap.reason)}</small>`).join(''):'';
      if(!buttons&&!mute&&!volume&&!settings&&!extras&&!reasons)return '';
      return `<div class="mm-native-device"><b>${escape(d.name)}</b><small>${escape(rhiMmStateLabel(this._hass,d.state))}${d.shared?' · '+this.t('shared_source'):''}${d.group_members?.length>1?' · '+this.t('grouped')+' ('+d.group_members.length+' '+this.t('players')+')':''}</small>${buttons||mute?`<div class="mm-native-buttons">${buttons}${mute}</div>`:''}${volume}${settings}${extras}${reasons}</div>`;
    }).join('');
    if(!body)return '';
    return quick?`<div class="mm-quick-controls">${body}</div>`:
      `<details class="mm-surface mm-native-fold" data-persist="${escape(room.id+':controls')}"
        ${this._expanded.has(room.id+':controls')?'open':''}>
        <summary>${this.t('device_controls')}</summary>
        <div class="mm-native-controls">${body}</div>
      </details>`;
  }
  productSpecifications(device){
    if(device.foundation_approved!==true||device.product_profile?.identity_evidence!=='exact_native_ha_device_registry')return '';
    const specs=device.product_profile.characteristics||{};
    const keys=['screen_inches','panel','resolution','amplified_channels','subwoofer_outputs','hdmi_inputs','hdmi_outputs','touch_points'];
    const rows=keys.filter(k=>typeof specs[k]==='string'||Number.isFinite(specs[k]));
    if(!rows.length)return '';
    return `<div class="mm-product-specs"><small><b>${this.t('product_specs')}</b></small>${rows.map(k=>`<small>${this.t('spec_'+k)}: ${rhiUxEscape(typeof specs[k]==='number'?new Intl.NumberFormat(this._hass?.locale?.language||'en').format(specs[k]):specs[k])}</small>`).join('')}</div>`;
  }
  roomAvailableControls(device){
    const labels={power_on:'on',power_off:'off',source:'input',volume:'volume',volume_up:'volume_up',volume_down:'volume_down',mute:'mute',play:'play',pause:'pause',stop:'stop',next:'next',previous:'previous',remote_key:'remote_keys',sound_mode:'sound_mode',join_group:'add_player',unjoin_group:'leave_group',harmony_activity:'harmony_activity'};
    const capabilities=Object.entries(device.controls||{}).filter(([key,value])=>device.foundation_approved&&value?.enabled&&labels[key]).map(([key])=>this.t(labels[key]));
    return capabilities.length?`<small>${this.t('available_room_controls')}: ${rhiUxEscape(capabilities.join(' · '))}</small>`:'';
  }
  deviceNotificationActions(device){
    if(!this._hass?.user?.is_admin||!this._hass?.services?.rhi_notifications?.get_rules||
       !device.foundation_approved)return '';
    return (device.notification_destinations||[]).filter(d=>typeof d.endpoint_id==='string'&&d.endpoint_id.startsWith('ha_notify:'))
      .map(d=>`<button class="mm-link" type="button" data-notification-destination="${rhiUxEscape(d.endpoint_id)}">${this.t('notifications')} · ${rhiUxEscape(d.name)}${d.available?'':' · '+this.t('unavailable')}</button>`).join('');
  }
  roomRoutes(room){
    const cec=room.activities.flatMap(activity=>(activity.cec_links||[]).map(link=>{
      const source=room.devices.find(d=>d.key===link.source)?.name||link.source;
      const target=room.devices.find(d=>d.key===link.target)?.name||link.target;
      return `<div class="mm-route"><b>${rhiUxEscape(activity.name)} · ${this.t('cec_activity')}</b>
        <span>${rhiUxEscape(source)} → ${rhiUxEscape(target)} · ${this.t('cec_skips')}:
        ${rhiUxEscape(link.skipped.join(', '))}</span></div>`;
    }));
    const steps=room.activities.flatMap(a=>(a.routes||[]).map(r=>({...r,activity:a.name})));return `<article class="mm-surface"><h3>${this.t('routes')}</h3>${steps.length||cec.length?`<div class="mm-device-list">${cec.join('')}${steps.map(r=>`<div class="mm-route"><b>${rhiUxEscape(r.activity)}</b><span>${rhiUxEscape(r.type)} · ${rhiUxEscape(r.target||r.selected||this.t('not_published'))}${r.status?` · ${rhiUxEscape(r.status)}`:''}</span></div>`).join('')}</div>`:rhiUxState({state:'empty',title:this.t('no_routes'),detail:this.t('route_help')})}</article>`;}
  discovery(model){
    if((this._optionsStep||this._optionsBusy||this._optionsError)&&this._hass?.user?.is_admin===true)
      return this.renderOptionsEditor();
    return `<section class="mm-surface mm-discovery-launch">
      <h3>${this.t('wh_discovered')}</h3>
      <p>${this.t('settings_discovery_hint')}</p>
      ${this._hass?.user?.is_admin===true?
        `<div class='mm-setup-actions'><button type="button" data-mm-option-action="complete_setup">${this.t('settings_open_discovery')}</button><button type='button' data-mm-option-action='dell_add'>${this.t('wh_add_display')}</button></div>${this._optionsNotice?this.renderOptionsEditor():''}`:
        `<p>${this.t('settings_admin_help')}</p>`}
    </section>`;
  }
  settings(model){
    if(this._optionsStep?.step_id==='complete_setup'&&this._hass?.user?.is_admin===true)
      return this.renderOptionsEditor();
    const esc=rhiUxEscape,manage=this._hass?.user?.is_admin===true;
    const category=this._settingsCategory;
    // Normal admin entry uses the existing canonical Options Flow workspace,
    // not a second map reconstructed from room sensor memberships. Read-only
    // summaries remain useful without a working native configuration API.
    if(manage&&typeof this._hass.callApi==='function'&&typeof this._hass.callWS==='function'){
      if(this._optionsStep||this._optionsBusy||this._optionsError)return this.renderOptionsEditor();
      const sections=[['locations','rooms','mdi:floor-plan','settings_rooms_hint'],
        ['devices','devices','mdi:television','settings_devices_hint'],
        ['activities','activities','mdi:play-box-multiple-outline','settings_activities_hint']];
      return `<section class="mm-section mm-settings"><div class="mm-heading"><h2>${esc(this.t('settings'))}</h2></div>
        ${this._optionsNotice?`<p role="status">${esc(this._optionsNotice)}</p>`:''}
        <div class="mm-settings-launch">${sections.map(([id,label,icon,hint])=>`<button type="button" data-mm-settings-category="${id}">
          <ha-icon icon="${icon}"></ha-icon><span><strong>${esc(this.t(label))}</strong>
          <small>${esc(this.t(hint))}</small></span><ha-icon icon="mdi:chevron-right"></ha-icon></button>`).join('')}</div>
        <div class="mm-settings-advanced"><button type="button" data-mm-option-action="yaml">${esc(this.t('settings_edit_all_yaml'))}</button></div>
        </section>`;
    }
    const groups={
      locations:model.rooms.map(room=>({
        id:room.id,room,label:room.name,
        subtitle:[room.floor_name,room.area_name].filter(Boolean).join(' · '),
        scope:'room',objectId:''})),
      devices:model.rooms.flatMap(room=>(room.devices||[]).map(device=>({
        id:room.id+':'+device.key,room,device,
        label:device.name,subtitle:room.name+' · '+rhiMmRoleLabel(this._hass,device.role),
        scope:'device',objectId:device.key}))),
      activities:model.rooms.flatMap(room=>(room.activities||[]).map(activity=>({
        id:room.id+':'+activity.id,room,activity,
        label:activity.name,subtitle:room.name,
        scope:'activity',objectId:activity.id}))),
    };
    const entries=groups[category]||[];
    const remembered=this._settingsSelections.get(category);
    const rememberedEntry=entries.find(item=>item.id===remembered);
    const contextualEntry=entries.find(item=>item.room.id===this._room);
    // Follow the selected room from Overview/Insights, unless an explicit
    // object choice within that same room is already remembered.
    const selected=(rememberedEntry&&(!this._room||rememberedEntry.room.id===this._room)?
      rememberedEntry:contextualEntry)||entries[0];
    const itemRows=entries.map(item=>`<button type="button" class="mm-settings-item ${selected?.id===item.id?'active':''}"
        data-mm-settings-pick="${esc(item.id)}" aria-pressed="${selected?.id===item.id}">
        <strong>${esc(item.label)}</strong><small>${esc(item.subtitle)}</small></button>`).join('');
    const classes=[
      ['locations',this.t('settings_floor_rooms')],
      ['devices',this.t('devices')],
      ['activities',this.t('activities')],
    ];
    const menu=classes.map(([key,label])=>`<button type="button"
      data-mm-settings-category="${esc(key)}"
      class="mm-settings-nav ${category===key?'active':''}" aria-pressed="${category===key}">
      ${esc(label)}</button>`).join('');
    const scopeButton=selected&&manage?`<button type="button" class="mm-settings-yaml"
      data-mm-option-action="expert_yaml" data-mm-option-room="${esc(selected.room.id)}"
      data-mm-option-scope="${esc(selected.scope)}" data-mm-option-id="${esc(selected.objectId)}">
      <ha-icon icon="mdi:code-tags"></ha-icon>${this.t('settings_yaml')}</button>`:'';
    const selectedActivity=selected?.activity;
    const selectedDevice=selected?.device;
    const activityDevices=selectedActivity?`<div class='mm-activity-device-stage'>
      ${(selected.room.devices||[]).map(device=>{
        const included=(selectedActivity.device_keys||[]).includes(device.key);
        const ready=device.foundation_approved===true;
        return `<div class='mm-device-choice ${included?'selected':''}'>
          <ha-icon icon='${included?'mdi:check-circle':'mdi:circle-outline'}'></ha-icon>
          <span><b>${esc(device.name)}</b><small>${esc(rhiMmRoleLabel(this._hass,device.role))}
            · ${esc(rhiMmStateLabel(this._hass,device.state))}</small></span>
          ${!ready?`<small class='mm-room-error'>${this.t('diag_not_selected')}</small>`:''}
        </div>`;
      }).join('')}
    </div>`:'';

    const script=selectedActivity?`<div class="mm-script-devices">
      ${(selectedActivity.device_keys||[]).map(key=>{
        const device=selected.room.devices.find(d=>d.key===key);
        const all=selectedActivity.script_steps||[];
        const steps=all.filter(step=>step.device_key===key);
        const stop=(selectedActivity.stop_script_steps||[]).filter(step=>step.device_key===key);
        const goals=(selectedActivity.target_state?.targets||[]).filter(target=>target.device_key===key);
        const power=selectedActivity.power_plan?.find(item=>item.device_key===key);
        const ready=power?.action==='cec_wake'?this.t('settings_cec_wake'):
          power?.action==='ensure_ready'?this.t('settings_ensure_ready'):this.t('not_published');
        const renderSteps=(rows,kind)=>rows.map(step=>{
          const detail=step.action==='volume'&&typeof step.level==='number'?
            Math.round(step.level*100)+'%':
            step.action==='mute'&&typeof step.value==='boolean'?this.t(step.value?'mute':'unmute'):
            step.action==='delay'&&typeof step.milliseconds==='number'?
            step.milliseconds+' ms':
            step.action==='wait_until'?
            (Array.isArray(step.states)?step.states.join(', '):'')+
              (typeof step.timeout==='number'?' · '+this.t('settings_wait_timeout')+
                ' '+step.timeout+' s':''):
            step.value??step.candidates?.join(', ')??step.level??'';
          // The engine only applies inter-step delay between two ordinary
          // commands, not after the last command or beside explicit waits.
          const next=kind==='steps'?all[step.index]:null;
          const pause=kind==='steps'&&next&&!['delay','wait_until'].includes(step.action)&&
            !['delay','wait_until'].includes(next.action);
          const delay=pause?`${step.delay_ms!==undefined?this.t('settings_delay_override'):
            this.t('settings_delay_inherited')} · ${esc(step.delay_ms??selected.room.default_step_delay_ms??0)} ms`:'';
          const actionName=this.t('script_action_'+step.action);
          return `<li class="mm-script-step"><span>${esc(step.index)}. ${esc(actionName)}
            ${detail!==''?`<b>${esc(detail)}</b>`:''}</span>
            <div class="mm-step-actions">${delay?`<small>${delay}</small>`:''}
              </div></li>`;
        }).join('');
        return `<section class="mm-script-device">
          <div class="mm-script-device-head"><strong>${esc(device?.name||key)}</strong>
          <small>${this.t('settings_expected')}: ${esc(goals.length?goals.map(g=>g.type+' · '+(Array.isArray(g.expected)?g.expected.join(', '):g.expected)).join('; '):this.t('not_published'))}</small></div>
          <div class="mm-script-automatic"><ha-icon icon="mdi:power"></ha-icon>
            <span>${this.t('settings_automatic_start')}: ${ready}${power?.post_power_on_delay_ms>0?
   ' · '+this.t('settings_post_power_delay')+': '+power.post_power_on_delay_ms+' ms':''}</span></div>
          <ol class="mm-script-steps">${renderSteps(steps,'steps')||
            `<li>${this.t('settings_no_steps')}</li>`}</ol>
          <details class="mm-script-stop"><summary>${this.t('settings_stop_actions')}</summary>
            <ol class="mm-script-steps">${renderSteps(stop,'stop_steps')}
              <li class="mm-script-automatic">${this.t('settings_automatic_stop')}</li>
            </ol>
          </details>
          </section>`;
      }).join('')}</div>`:'';
    const details=!selected?`<p class="mm-muted">${this.t('settings_empty')}</p>`:
      selectedActivity?`${manage?`<div class="mm-setup-actions"><button type="button" data-mm-option-action="complete_setup" data-mm-option-room="${esc(selected.room.id)}" data-mm-option-activity="${esc(selectedActivity.id)}">${this.t('setup_edit_activity')}</button></div>`:''}${activityDevices}
        <details class="mm-setup-advanced"><summary>${this.t('settings_edit_steps')}</summary>${script}
        <section class="mm-activity-configured-actions">
          <h4>${this.t('settings_activity_shortcuts')}</h4>
          ${(selectedActivity.button_map||[]).length?
            (selectedActivity.button_map||[]).map(b=>`<p>
              <b>${esc(b.button.replaceAll('_',' '))}</b> →
              ${esc(selected.room.devices.find(d=>d.key===b.device_key)?.name||b.device_key)}
              · ${esc(b.action)} ${b.value?esc(b.value):''}
              ${b.enabled?'':`<small class="mm-room-error">${this.t('action_unavailable')}</small>`}
            </p>`).join(''):`<p class="mm-muted">${this.t('settings_no_mapping')}</p>`}
          ${(selectedActivity.macros||[]).length?
            selectedActivity.macros.map(m=>`<div class="mm-macro-entry"><b>${esc(m.name)}</b> ·
              ${m.steps} ${this.t('settings_step_count')}
              ${m.enabled?'':`<small class="mm-room-error">${this.t('action_unavailable')}</small>`}
              <details class="mm-script-stop">
                <summary>${this.t('settings_edit_steps')} · ${esc(m.name)}</summary>
                <ol class="mm-script-steps">${(m.script_steps||[]).map(step=>{
                  const device=selected.room.devices.find(d=>d.key===step.device_key);
                  const value=step.value??step.candidates?.join(', ')??step.level??
                    step.milliseconds??step.states?.join(', ')??'';
                  const next=m.script_steps?.[step.index];
                  const between=next&&!['delay','wait_until'].includes(step.action)&&
                    !['delay','wait_until'].includes(next.action);
                  const timing=step.action==='delay'?`${step.milliseconds} ms`:
                    step.action==='wait_until'?`${step.timeout} s timeout`:
                    between?`${step.delay_ms??selected.room.default_step_delay_ms??0} ms`:'';

                  return `<li class="mm-script-step">${esc(step.index)}.
                    ${esc(device?.name||step.device_key)} →
                    ${esc(this.t('script_action_'+step.action))}
                    ${value!==''?`<b>${esc(value)}</b>`:''}
                    ${timing?`<small>${esc(timing)}</small>`:''}</li>`;
                }).join('')}</ol>
              </details>
            </div>`).join(''):`<p class="mm-muted">${this.t('settings_no_macro')}</p>`}
        </section></details>`:
      selectedDevice?`<div class="mm-settings-facts">
        ${!selectedDevice.foundation_approved?`<p class="mm-room-error">${esc(this.t('diag_not_selected'))}</p>
          <p class="mm-source-repair-hint">${esc(this.t('source_repair_hint'))}</p>`:'' }
        <p>${this.t('native_state')}: ${esc(rhiMmStateLabel(this._hass,selectedDevice.state))}</p>
        <p>HDMI-CEC: ${selectedDevice.hdmi_cec_enabled?this.t('enabled'):this.t('not_confirmed')}</p>
        <p>${this.t('settings_post_power_delay')}: ${esc(selectedDevice.post_power_on_delay_ms??0)} ms</p>
        ${this.roomAvailableControls(selectedDevice)}</div>
${manage?`<div class="mm-setup-actions"><button type="button" data-mm-option-action="complete_setup"
          data-mm-option-room="${esc(selected.room.id)}" data-mm-option-device="${esc(selected.objectId)}">${selectedDevice.foundation_approved?this.t('settings_device_native_settings'):this.t('source_repair_action')}</button>
        </div>`:''}`:
      `<div class="mm-settings-facts">
         <p>${this.t('room')}: ${esc(selected.room.name)}</p>
         <p>${this.t('floor_navigation')}: ${esc(selected.room.floor_name||this.t('not_published'))}</p>
         ${!selected.room.floor_name?`<p class='mm-source-repair-hint'>${esc(this.t('floor_missing_help'))}</p>`:''}
         <p>${this.t('setup_devices')}: ${selected.room.devices.length}</p>
       </div>${manage?`<div class="mm-setup-actions">
         <button type="button" data-mm-option-action="rename_room"
           data-mm-option-room="${esc(selected.room.id)}">${this.t('setup_edit_location')}</button>
         <button type="button" data-mm-option-action="edit_room"
           data-mm-option-room="${esc(selected.room.id)}">${this.t('setup_edit_devices')}</button>
         <button type="button" data-mm-option-action="remove_room"
           data-mm-option-room="${esc(selected.room.id)}">${this.t('settings_remove_room')}</button>
       </div>`:''}`;
    const add=!manage?'':category==='activities'?`<div class="mm-setup-actions">
      <button type="button" data-mm-option-action="add_activity"
        ${selected?`data-mm-option-room="${esc(selected.room.id)}"`:''}>${this.t('setup_add_activity')}</button>
      <button type="button" data-mm-option-action="script_defaults">${this.t('settings_default_delay')}</button>
      ${selected?`<span class="mm-muted">${esc(selected.room.default_step_delay_ms??0)} ms</span>`:''}
      </div>`:category==='locations'?`<button type="button" data-mm-option-action="add_room">${this.t('setup_add_room')}</button>`:
      `<div class="mm-setup-actions">
        <button type="button" data-mm-option-action="complete_setup" data-mm-option-category="devices">${this.t('devices')}</button>
        <button type="button" data-mm-option-action="device_add">${this.t('wh_add_device_native')}</button>
        <button type="button" data-mm-option-action="dell_add">${this.t('wh_add_display')}</button>
      </div>`;
    return `<section class="mm-section mm-settings">
      <div class="mm-heading"><h2>${this.t('settings')}</h2>
        ${manage?`<div class='mm-settings-primary-actions'>
          <button type='button' class='mm-settings-configure-all'
            data-mm-option-action='complete_setup'
            ${this._optionsStep||this._optionsBusy?'disabled':''}>
            <ha-icon icon='mdi:home-edit-outline'></ha-icon>${this.t('whole_home_setup')}</button>
          <button type="button" class="mm-settings-yaml mm-global-yaml"
            data-mm-option-action="yaml" ${this._optionsStep||this._optionsBusy?'disabled':''}>
            <ha-icon icon="mdi:code-tags"></ha-icon>${this.t('settings_edit_all_yaml')}</button>
        </div>`:''}</div>
      <div class="mm-settings-layout">
        <nav class="mm-settings-menu" aria-label="${this.t('settings')}">${menu}</nav>
        <div class="mm-settings-main">
          ${this._optionsStep||this._optionsBusy||this._optionsError?
            this.renderOptionsEditor():
            `<div class="mm-settings-heading"><h3>${esc(selected?.label||classes.find(c=>c[0]===category)?.[1]||'')}</h3>
              ${scopeButton}</div>
              ${add}
              <div class="mm-settings-choices">${itemRows}</div>
              ${details}
              ${this._optionsNotice?this.renderOptionsEditor():''}`}
        </div>
      </div>
    </section>`;
  }

  activities(model){
    // This is a configuration map, never a second activity executor. The
    // native Multimedia Options Flow remains the sole atomic config writer.
    const manage=this._hass.user?.is_admin;
    const cards=model.rooms.map(room=>{
      const devices=room.devices||[];
      const activities=room.activities||[];
      const location=[room.floor_name,room.area_name].filter(Boolean).join(' · ');
      const deviceSummary=`${devices.length} ${this.t('setup_devices').toLowerCase()}`;
      const items=activities.map(activity=>{
        const cast=(activity.device_keys||[]).map(key=>devices.find(d=>d.key===key)?.name||key);
        const routes=(activity.routes||[]).map(route=>{
          const device=devices.find(d=>d.key===route.device_key);
          return `${device?.name||route.device_key}: ${route.selected||this.t('not_published')}${route.status&&route.status!=='confirmed'?' ('+route.status+')':''}`;
        });
        const images=(activity.device_keys||[]).map(key=>devices.find(d=>d.key===key))
          .filter(Boolean).slice(0,4).map(device=>rhiMmDeviceArt(device,this.t('illustrative_device_art'))).join('');
        return `<div class="mm-setup-activity">
            <div class="mm-activity-identity"><div><b>${rhiUxEscape(activity.name)}</b>
            <small>${rhiUxEscape(cast.join(' · ')||this.t('setup_devices'))}</small></div>
            ${images?`<div class="mm-activity-visuals">${images}</div>`:''}</div>
            ${activity.device_keys?.length&&!activity.device_keys.some(key=>devices.find(d=>d.key===key)?.role==='player')?
              `<small>${this.t('setup_native_route_only')}</small>`:''}
            ${routes.length?`<small>${rhiUxEscape(routes.join(' · '))}</small>`:''}
            ${activity.cec_links?.length?`<small>${this.t('cec_activity')}:
              ${rhiUxEscape(activity.cec_links.map(link=>link.source+' → '+link.target+' ('+link.skipped.join(', ')+')').join(' · '))}</small>`:''}
            ${!activity.available?`<small class="mm-setup-review">${rhiUxEscape(activity.disabled_reason||this.t('review'))}</small>`:''}
            ${manage?`<div class="mm-setup-actions">
              <button type="button" data-mm-option-action="quick_edit_activity" data-mm-option-room="${rhiUxEscape(room.id)}"
                data-mm-option-activity="${rhiUxEscape(activity.id)}">${this.t('setup_edit_activity')}</button>
              <details class="mm-setup-advanced"><summary>${this.t('setup_more_actions')}</summary>
                <button type="button" data-mm-option-action="edit_activity" data-mm-option-room="${rhiUxEscape(room.id)}"
                  data-mm-option-activity="${rhiUxEscape(activity.id)}">${this.t('setup_edit_cast')}</button>
                <button type="button" data-mm-option-action="cec_activity" data-mm-option-room="${rhiUxEscape(room.id)}"
                  data-mm-option-activity="${rhiUxEscape(activity.id)}">${this.t('setup_cec_activity')}</button>
                <button type="button" data-mm-option-action="expert_yaml" data-mm-option-scope="activity"
                  data-mm-option-room="${rhiUxEscape(room.id)}" data-mm-option-id="${rhiUxEscape(activity.id)}">${this.t('setup_expert_yaml')}</button>
                <button type="button" data-mm-option-action="remove_activity" data-mm-option-room="${rhiUxEscape(room.id)}"
                  data-mm-option-activity="${rhiUxEscape(activity.id)}">${this.t('setup_remove_activity')}</button>
              </details></div>`:''}
          </div>`;
      }).join('');
      return `<article class="mm-setup-room"><div class="mm-setup-head">
          <div><h3>${rhiUxEscape(room.name)}</h3>
            <small class="mm-setup-caption">${rhiUxEscape(location||deviceSummary)}</small></div>
          <span class="mm-phase mm-phase-${room.attention?'warn':'idle'}">${rhiUxEscape(rhiMmRoomStatus(room,this._hass))}</span>
        </div><div class="mm-setup-activities">${items||
          `<span class="mm-muted">${this.t('no_activities')}</span>`}</div>
        <details class="mm-setup-devices"><summary>${rhiUxEscape(deviceSummary)}</summary>
          <div class="mm-setup-device-list">${devices.map(d=>`<span class="mm-setup-device ${!d.available||!d.foundation_approved?'mm-setup-device-warn':''}">
            ${rhiMmDeviceArt(d,this.t('illustrative_device_art'))}
            <b>${rhiUxEscape(rhiMmRoleLabel(this._hass,d.role))}</b> ${rhiUxEscape(d.name)} <small>${rhiUxEscape(rhiMmStateLabel(this._hass,d.state))}</small>
            ${manage?`<button type="button" data-mm-option-action="expert_yaml"
              data-mm-option-scope="device" data-mm-option-room="${rhiUxEscape(room.id)}"
              data-mm-option-id="${rhiUxEscape(d.key)}">${this.t('setup_expert_yaml')}</button>`:''}</span>`).join('')}</div>
        </details>
        <div class="mm-setup-actions">
          ${manage?`<button type="button" data-mm-option-action="add_activity" data-mm-option-room="${rhiUxEscape(room.id)}">${this.t('setup_add_activity')}</button>
            <button type="button" data-mm-option-action="rename_room" data-mm-option-room="${rhiUxEscape(room.id)}">${this.t('setup_edit_location')}</button>
            <button type="button" data-mm-option-action="edit_room" data-mm-option-room="${rhiUxEscape(room.id)}">${this.t('setup_edit_devices')}</button>
            <details class="mm-setup-advanced"><summary>${this.t('setup_more_actions')}</summary>
              <button type="button" data-mm-option-action="cec_device" data-mm-option-room="${rhiUxEscape(room.id)}">${this.t('setup_cec_devices')}</button>
              <button type="button" data-mm-option-action="expert_yaml" data-mm-option-scope="room"
                data-mm-option-room="${rhiUxEscape(room.id)}">${this.t('setup_expert_yaml')}</button>
              <button type="button" data-mm-option-action="remove_room" data-mm-option-room="${rhiUxEscape(room.id)}">${this.t('setup_remove_room')}</button>
            </details>`:''}
          <button class="mm-link" type="button" data-nav="rooms" data-room="${rhiUxEscape(room.id)}">${this.t('setup_room_details')} <ha-icon icon="mdi:chevron-right"></ha-icon></button>
          ${manage?`<a href="/config/integrations/integration/rhi_multimedia">${this.t('setup_manage')} <ha-icon icon="mdi:cog-outline"></ha-icon></a>`:''}
        </div></article>`;
    }).join('');
    return `<section class="mm-section"><div class="mm-heading"><div><h2>${this.t('setup_rooms')}</h2>
      <p>${this.t('setup_help_short')}</p></div>
      ${manage?`<div class="mm-setup-actions"><button type="button" class="mm-link" data-mm-option-action="guided_activity">${this.t('setup_guided_activity')}</button>
        <button type="button" class="mm-link" data-mm-option-action="add_room">${this.t('setup_add_room')}</button></div>`:''}</div>
      ${this.renderOptionsEditor()}
      ${model.rooms.length?`<div class="mm-setup-grid">${cards}</div>`:
        rhiUxState({state:'empty',title:this.t('no_rooms'),detail:this.t('create_room')})}
      </section>`;
  }
  devices(model){
    // One visual asset row may serve several rooms. Expert edits must always
    // target an exact room + role key, never an ambiguous inferred source.
    const manage=this._hass?.user?.is_admin===true;
    const byAsset=new Map();
    for(const room of model.rooms)for(const device of room.devices){
      const id=(device.owner_domain||'rhi_multimedia')+':'+(device.asset_id||device.physical_id||device.entity_id);
      const existing=byAsset.get(id);
      const binding={room:room.id,key:device.key,location:room.name};
      if(existing){
        existing.rooms.add(room.name);existing.roles.add(device.role);
        existing.bindings.push(binding);
      }else byAsset.set(id,{...device,rooms:new Set([room.name]),
        roles:new Set([device.role]),bindings:[binding]});
    }
    const rows=[...byAsset.values()].map(device=>({...device,
      room:[...device.rooms].join(', '),role_label:[...device.roles].map(role=>rhiMmRoleLabel(this._hass,role)).join(', ') }));
    return `<section class="mm-section"><div class="mm-heading">
      <div><h2>${this.t('devices_roles')}</h2><p>${this.t('device_help')}</p></div>
      ${manage?`<div class="mm-setup-actions"><button type="button" class="mm-link" data-mm-option-action="add_room">${this.t('setup_add_room')}</button>
        ${model.rooms.length?`<button type="button" class="mm-link" data-mm-option-action="edit_room">${this.t('setup_edit_devices')}</button>`:''}</div>`:''}</div>
      ${manage?this.renderOptionsEditor():''}
      ${rows.length?`<div class="mm-device-table"><div class="mm-table-head">
        <span>${this.t('device')}</span><span>${this.t('role_room')}</span>
        <span>${this.t('native_state')}</span><span>Foundation</span></div>
        ${rows.map(d=>`<div class="mm-table-row">
          <div class="mm-table-asset">
            <div class="mm-device-identity">
              ${rhiMmDeviceArt(d,this.t('illustrative_device_art'))}
              <div><b>${rhiUxEscape(d.name)}</b>
                ${d.product_profile?.identity_evidence==='exact_native_ha_device_registry'
                  ?`<small>${rhiUxEscape(d.product_profile.manufacturer)} · ${rhiUxEscape(d.product_profile.model)}</small>`:''}
              </div>
            </div>
            ${this.nativeMediaPlayerAction(d)}
            ${(d.visual_ref&&d.visual?.presentation?.variants?.detail)||this.productSpecifications(d)?`
              <details class="mm-device-detail">
                <summary>${this.t('product_details')}</summary>
                <div class="mm-device-detail-content">
                  ${rhiMmDeviceArt(d,this.t('illustrative_device_art'),'detail')}
                  <div><strong>${rhiUxEscape(d.product_profile?.manufacturer||'')}
                    ${rhiUxEscape(d.product_profile?.model||'')}</strong>
                  ${d.visual_ref&&d.visual?.presentation?.variants?.detail?`<small>${this.t('illustrative_device_art')}</small>`:''}${this.productSpecifications(d)}</div>
                </div>
              </details>`:''}
            ${manage?`<details class="mm-setup-advanced">
              <summary>${this.t('setup_expert_yaml')}</summary>
              ${d.bindings.map(b=>`<button type="button" data-mm-option-action="expert_yaml"
                data-mm-option-scope="device" data-mm-option-room="${rhiUxEscape(b.room)}"
                data-mm-option-id="${rhiUxEscape(b.key)}">
                ${rhiUxEscape(b.location)} · ${rhiUxEscape(b.key)}</button>`).join('')}
              </details>`:''}${this.deviceNotificationActions(d)}</div>
          <span>${rhiUxEscape(d.role_label)} · ${rhiUxEscape(d.room)}</span>
          <span>${rhiUxEscape(rhiMmStateLabel(this._hass,d.state))}</span>
          <span>${d.foundation_approved?this.t('approved'):this.t('review')}</span>
        </div>`).join('')}</div>`:
        rhiUxState({state:'empty',title:this.t('no_devices'),detail:this.t('no_bound')})}
      </section>`;
  }

  insights(model){
    // Resident task order: problem -> affected device/route -> permitted fix.
    // No summary counters or invented event history; evidence belongs to the
    // existing native activity/target projection.
    const esc=rhiUxEscape;
    // A selected room leads its object workspace; the rest of the house
    // remains reachable, with attention first among the other rooms.
    const rooms=[...model.rooms].sort((a,b)=>
      Number(b.id===this._room)-Number(a.id===this._room)||
      Number(b.attention===true)-Number(a.attention===true)||
      String(a.name).localeCompare(String(b.name)));
    const cards=rooms.map(room=>{
      const target=room.target_state;
      const misses=(target?.targets||[]).filter(item=>item.status!=='observed');
      const offline=(room.devices||[]).filter(d=>d.available===false||d.foundation_approved===false);
      const unapproved=offline.filter(d=>d.foundation_approved===false);
      const unavailable=offline.filter(d=>d.foundation_approved===true&&d.available===false);
      const attention=room.attention===true;
      // A provider failure may contain internal keys and entity names.
      // Present a user explanation on D0; keep exact messages folded under
      // diagnostics where they remain useful as genuine source evidence.
      const affected=offline[0]||room.devices?.find(d=>d.key===misses[0]?.device_key);
      const invalidSelection=offline.find(d=>d.foundation_approved===false);
      const message=room.phase==='starting'||room.phase==='stopping'?
        this.t('waiting'):
        unapproved.length?`${unapproved.length} ${this.t('insights_devices_not_approved')}`:
        unavailable.length?`${unavailable.length} ${this.t('insights_devices_offline')}`:
        attention&&misses.length?`${affected?.name||room.name}: ${this.t('insights_target_mismatch')}`:
        attention?this.t('insights_attention'):
        this.t('insights_no_issue');
      const latest=room.last_attempt;
      const manage=this._hass?.user?.is_admin===true;
      const deviceRepairs=(rows,label)=>!manage||!rows.length?'':rows.length===1?
        `<button type='button' data-mm-settings-open='devices' data-room='${esc(room.id)}'
          data-device='${esc(rows[0].key)}'>${this.t(label)}</button>`:
        `<details><summary>${this.t(label)} · ${rows.length}</summary>
          <div class="mm-insight-actions">${rows.map(device=>`<button type='button' data-mm-settings-open='devices'
            data-room='${esc(room.id)}' data-device='${esc(device.key)}'>${esc(device.name)}</button>`).join('')}</div></details>`;
      const repairAction=deviceRepairs(unapproved,'source_repair_action');
      const offlineAction=deviceRepairs(unavailable,'insights_review_device');
      const mismatchActivities=(room.activities||[]).filter(a=>
        (!room.activity_id||a.id===room.activity_id)&&
        (a.routes||[]).some(route=>
          misses.some(item=>item.device_key===route.device_key)&&
          route.status&&!['confirmed','observed'].includes(route.status)));
      // More than one plausible route requires a human selection; do not
      // silently open an arbitrary activity or invent physical input identity.
      const mismatchedActivity=mismatchActivities.length===1?mismatchActivities[0]:null;
      const routeAction=misses.length&&mismatchedActivity&&manage?
        `<button type='button' data-mm-settings-open='activities'
          data-room='${esc(room.id)}' data-activity='${esc(mismatchedActivity.id)}'>
          ${this.t('insights_review_route')}</button>`:'';
      const more=room.id+':insights:details';
      const targeted=misses.map(item=>{
        const name=(room.devices||[]).find(d=>d.key===item.device_key)?.name||item.device_key;
        const expected=Array.isArray(item.expected)?item.expected.join(', '):item.expected;
        return `<div class="mm-insight-target"><b>${esc(name)}</b>
          <span>${this.t('settings_expected')}: ${esc(expected??this.t('not_published'))}</span>
          <span>${this.t('target_actual')}: ${esc(item.actual??this.t('not_published'))}</span></div>`;
      }).join('');
      const group=(rows,label)=>rows.length?`<div class="mm-insight-target">
        <b>${esc(label)} · ${rows.length}</b>
        <span>${esc(rows.map(d=>d.name).join(', '))}</span></div>`:'';
      const devices=group(unapproved,this.t('diag_not_selected'))+
        group(unavailable,this.t('diag_device_unavailable'));
      const fix=rhiMmCanRun(room,'recover_activity')?`<button type="button"
          class="mm-insight-fix" data-action="recover_activity" data-room="${esc(room.id)}">
          <ha-icon icon="mdi:restore"></ha-icon>${this.t('recover')}</button>`:'';
      const state=attention?this.t('insights_attention'):rhiMmRoomStatus(room,this._hass);
      const open=attention||offline.length>0;
      // One primary remedy for the displayed cause. Other allowed actions
      // remain accessible under Details.
      const actions=[repairAction,offlineAction,routeAction,fix].filter(Boolean);
      const primary=actions[0]||'';
      const secondary=actions.slice(1).join('');
      return `<article class="mm-surface mm-insight ${attention?'mm-insight-attention':''}">
        <div class="mm-insight-head">
          <div><h3>${esc(room.name)}</h3>
            <small>${esc(room.activity_name||this.t('no_activity'))}</small></div>
          <span class="mm-insight-state">${esc(state)}</span>
        </div>
        <p class="mm-insight-summary ${attention?'mm-room-error':''}">${esc(message)}</p>
        ${open&&(devices||targeted)?`<div class="mm-insight-affected">${devices}${targeted}</div>`:''}
        ${invalidSelection?`<p class='mm-source-repair-hint'>${esc(this.t('source_repair_hint'))}</p>`:''}
        ${!invalidSelection&&unavailable.length?`<p class='mm-source-repair-hint'>${esc(this.t('insights_native_offline_help'))}</p>`:''}
        ${!invalidSelection&&!unavailable.length&&misses.length?`<p class='mm-source-repair-hint'>${esc(this.t('insights_route_help'))}</p>`:''}
        <div class="mm-insight-actions" data-mm-primary-repair>${primary}
          <button type="button" data-nav="overview" data-room="${esc(room.id)}">
            ${this.t('insights_open_room')}</button>
          <button type="button" data-nav="diagnostics" data-room="${esc(room.id)}">
            ${this.t('diagnostics')}</button></div>
        ${this.feedback(room.id)}
        <details data-persist="${esc(more)}" ${this._expanded.has(more)?'open':''}>
          <summary>${this.t('insights_details')}</summary>
          ${secondary?`<div class="mm-insight-actions">${secondary}</div>`:''}
          ${latest?`<div class="mm-diag-status">
            <span>${this.t('last_attempt')}</span>
            <b>${esc(latest.kind||this.t('unknown'))} · ${esc(latest.result||this.t('unknown'))}</b>
            ${this._hass?.user?.is_admin===true&&latest.failed_at?`<small>${this.t('failed_step')}: ${esc(latest.failed_at)}</small>`:''}
          </div>`:''}
          ${room.last_control?`<div class="mm-diag-status">
            <span>${this.t('last_control')}</span>
            <b>${esc(room.last_control.action||this.t('unknown'))} · ${esc(room.last_control.result||this.t('unknown'))}</b></div>`:''}
          ${!open&&targeted?`<div class="mm-insight-affected">${targeted}</div>`:''}
          ${this._hass?.user?.is_admin===true&&room.error?`<p class="mm-room-error">${esc(room.error)}</p>`:''}
          ${this._hass?.user?.is_admin===true?[...new Set(room.warnings||[])]
            .map(warning=>`<p class="mm-room-error">${esc(warning)}</p>`).join(''):''}

        </details>
      </article>`;
    }).join('');
    return `<section class="mm-section mm-insights">
      <div class="mm-insights-list">${cards||rhiUxState({
        state:'empty',title:this.t('no_rooms'),detail:this.t('setup_help')})}</div>
    </section>`;
  }

  diagnostics(model,roomId=''){
    // Insights projects real runtime facts only: no synthetic availability,
    // historical averages, latency or counters. Expose route readback and
    // actionable recovery using the existing typed backend command.
    const escape=rhiUxEscape;
    const manage=this._hass?.user?.is_admin===true;
    const visible=roomId?model.rooms.filter(room=>room.id===roomId):model.rooms;
    const cards=visible.map(room=>{
      const devices=room.devices||[];
      const offline=devices.filter(d=>!d.available||!d.foundation_approved);
      const routes=(room.activities||[]).flatMap(activity=>
        (activity.routes||[]).map(route=>({activity:activity.name,route})));
      const routeRows=routes.map(({activity,route})=>{
        const device=devices.find(d=>d.key===route.device_key);
        const state=route.status||'unknown';
        const unclear=state!=='confirmed';
        return `<div class="mm-diag-route ${unclear?'mm-diag-route-review':''}">
          <b>${escape(activity)}</b><span>${escape(device?.name||route.device_key||this.t('unavailable'))} · ${escape(route.type)}:
          ${escape(route.target||route.selected||this.t('not_published'))}</span>
          <small>${escape(state)}${route.actual!=null?' · '+this.t('diag_actual')+': '+escape(route.actual):''}</small>
        </div>`;
      }).join('');
      const health=offline.map(d=>`<div class="mm-diag-route mm-diag-route-review">
        <b>${escape(d.name)}</b><span>${d.foundation_approved?this.t('diag_device_unavailable'):this.t('diag_not_selected')}</span>
        <small>${escape(d.state)}</small></div>`).join('');
      const latest=room.last_attempt;
      const trace=Array.isArray(latest?.trace)?latest.trace.slice(0,64):[];
      const traceRows=trace.map(item=>{
        const device=(room.devices||[]).find(row=>row.key===item.device_key);
        const number=Number.isInteger(item.index)&&item.index>0?String(item.index)+'. ':'';
        const stage=this.t('trace_phase_'+item.phase);
        const outcome=this.t('trace_result_'+item.result);
        const duration=typeof item.elapsed_ms==='number'&&Number.isFinite(item.elapsed_ms)&&item.elapsed_ms>=0?
          ' · '+Math.round(item.elapsed_ms)+' ms':'';
        return `<li><span class='mm-step-trace-action'>${escape(stage)} · ${escape(number)}${escape(device?.name||item.device_key||room.name)}
          · ${escape(String(item.action||this.t('unknown')).replaceAll('_',' '))}</span>
          <span class='mm-step-trace-result ${item.result==='failed'||item.result==='attention'?'mm-room-error':''}'>
            ${escape(outcome)}${duration}</span></li>`;
      }).join('');
      const traceDetail=trace.length?`<details class='mm-step-trace'
        data-persist='${escape(room.id+':diagnostics:trace')}'
        ${this._expanded.has(room.id+':diagnostics:trace')?'open':''}>
        <summary>${this.t('execution_trace')} · ${trace.length}</summary>
        <ol>${traceRows}</ol>
        ${latest.trace_truncated===true?`<p class='mm-muted'>${this.t('trace_truncated')}</p>`:''}
      </details>`:'';
      return `<article class="mm-surface">
        <h3>${escape(room.name)}</h3>
        <div class="mm-diag-status"><span>${this.t('phase')}</span><b>${escape(rhiMmRoomStatus(room,this._hass))}</b></div>
        <div class="mm-diag-status"><span>${this.t('approvals')}</span><b>${room.foundation_approved?this.t('valid'):this.t('review')}</b></div>
        <div class="mm-diag-status"><span>${this.t('confirmed_playback')}</span><b>${room.playing?this.t('playing'):this.t('not_confirmed')}</b></div>
        ${room.target_state?.targets?.length?`<details class="mm-diag-explain" data-persist="${escape(room.id+':target')}" ${this._expanded.has(room.id+':target')?'open':''}>
          <summary>${this.t('target_state')} · ${escape(room.target_state.status)}</summary>
          <div class="mm-diag-routes">${room.target_state.targets.map(t=>{
            const device=devices.find(d=>d.key===t.device_key);
            return `<div class="mm-diag-route ${t.status!=='observed'?'mm-diag-route-review':''}">
              <b>${escape(device?.name||t.device_key)}</b>
              <span>${escape(t.type)} · ${this.t('target_expected')}: ${escape(Array.isArray(t.expected)?t.expected.join(', '):t.expected)}</span>
              <small>${this.t('target_actual')}: ${escape(t.actual??this.t('not_published'))}
                · ${this.t(t.status==='observed'?'target_observed':'target_attention')}</small>
            </div>`;
          }).join('')}</div></details>`:''}
        ${room.last_attempt?`<div class="mm-diag-status"><span>${this.t('last_attempt')}</span><b>${escape(room.last_attempt.kind)} · ${escape(room.last_attempt.result)}</b></div>`:''}
        ${manage?traceDetail:''}
        ${room.last_control?`<div class="mm-diag-status"><span>${this.t('last_control')}</span><b>${escape(room.last_control.action)} · ${escape(room.last_control.result)}</b></div>`:''}
        ${manage&&room.error?`<p class="mm-room-error">${escape(room.error)}</p>`:''}
        ${manage&&room.warnings?.length?`<p class="mm-room-error">${[...new Set(room.warnings)].map(escape).join('; ')}</p>`:''}
        ${health?`<section class="mm-diag-explain"><h4>${this.t('diag_devices_attention')}</h4>${health}</section>`:''}
        ${routes.length?`<details class="mm-diag-explain" data-persist="${escape(room.id+':routes')}" ${this._expanded.has(room.id+':routes')?'open':''}>
          <summary>${this.t('routes')} (${routes.length})</summary>
          <div class="mm-diag-routes">${routeRows}</div></details>`:''}
        ${rhiMmCanRun(room,'recover_activity')?`<button type="button" class="mm-link mm-recover" data-room="${escape(room.id)}" data-action="recover_activity"><ha-icon icon="mdi:restore"></ha-icon>${this.t('recover')}</button>`:''}
        ${this.feedback(room.id)}
        ${manage?`<details data-persist="${escape(room.id)}:technical" ${this._expanded.has(room.id+':technical')?'open':''}>
          <summary>${this.t('technical')}</summary>
          <div class="mm-tech">${devices.map(d=>`<p><b>${escape(d.name)}</b>
              <small>${this.t('diag_asset_id')}: ${escape(d.asset_id||d.physical_id||this.t('not_published'))}</small>
              <small>visual_ref: ${escape(d.visual_ref||this.t('not_published'))} · ${escape(d.visual_status||'unknown')}</small>
              <small>${this.t('cec_device')}: ${d.hdmi_cec_enabled?this.t('enabled'):this.t('not_confirmed')}</small>
              ${d.product_profile?`<small>${this.t('verified_model')}: ${escape(d.product_profile.profile_id)} · ${escape(d.product_profile.identity_evidence)}</small>`:''}
              <small>${this.t('diag_source')}: ${escape(d.entity_id)} · ${escape(d.native_device_id||this.t('not_published'))}</small>
              <small>${this.t('diag_provider')}: ${escape(d.source_integration||this.t('not_published'))}</small>
              <small>${this.t('native_features')}: ${escape(d.native_supported_features??this.t('not_published'))}</small>
              <small>${this.t('native_readback_at')}: ${escape(d.native_readback_at||this.t('not_published'))}</small>
              <small>${this.t('readback_quality')}: ${escape(this.t('readback_'+(d.native_readback_quality||'unapproved')))}</small>
              ${Object.entries(d.controls||{}).map(([action,cap])=>`<small>${escape(action)}:
                ${cap.enabled?this.t('diag_command_allowed'):this.t('diag_command_blocked')}
                ${cap.reason?' · '+escape(cap.reason):''}</small>`).join('')}</p>`).join('')}</div>
        </details>`:''}
      </article>`;
    }).join('');
    return `<section class="mm-section"><div class="mm-heading"><div><h2>${this.t('runtime_diagnostics')}</h2><p>${this.t('diag_help')}</p></div>
      <button type="button" class="mm-link" data-nav="insights"
        ${roomId?`data-room="${escape(roomId)}"`:''}>${this.t('insights')}</button></div>
      ${manage?`<section class='mm-surface mm-selectable'><h3>Engineering evidence</h3><p>Export the actual Multimedia diagnostic record${roomId?' for this room':' for this installation'}. No native commands are sent.</p><button type='button' data-mm-diagnostic-export='${escape(roomId)}' ${this._diagnosticExport?.busy?'disabled':''}>${this._diagnosticExport?.busy?'Loading…':'Export diagnostics'}</button>
        ${this._diagnosticExport?.roomId===roomId&&this._diagnosticExport?.error?`<p role='alert'>Diagnostics could not be loaded. Use the native Home Assistant integration diagnostics if the API is unavailable.</p>`:''}
        ${this._diagnosticExport?.roomId===roomId&&this._diagnosticExport?.text?`<label>Diagnostic evidence<textarea readonly data-mm-diagnostics-text rows='12'>${escape(this._diagnosticExport.text)}</textarea></label><button type='button' data-mm-copy='diagnostics'>${rhiUxEscape(this.t('copy_diagnostics'))}</button><span data-mm-clipboard-status role='status'></span>`:''}</section>`:''}
      <div class="mm-diag-grid">${cards}</div></section>`;
  }
}

if(!customElements.get('homebrain-multimedia-card'))customElements.define('homebrain-multimedia-card',HomeBrainMultimediaCard);
window.customCards=window.customCards||[];
if(!window.customCards.some(card=>card.type==='homebrain-multimedia-card'))window.customCards.push({type:'homebrain-multimedia-card',name:'Robotix Multimedia',description:'Premium room/activity dashboard using native Multimedia room status.',preview:false});

})();
