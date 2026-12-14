export type Monster = {id:string;name:string;element:string;rarity:string;level:number;hp:number;attack:number;image:string;description:string};
export type EvolutionForm = {name:string;image:string;description:string;rarity:string;requiredLevel:number;hpBonus:number;attackBonus:number};
export const monsters:Monster[]=[
{id:'z-001',name:'Flameling',element:'FIRE',rarity:'COMMON',level:1,hp:100,attack:18,image:'🔥',description:'A lively little flame with a fearless heart.'},
{id:'z-002',name:'Aquaffin',element:'WATER',rarity:'UNCOMMON',level:1,hp:112,attack:16,image:'💧',description:'A calm spirit built to endure long battles.'},
{id:'z-003',name:'Mossbit',element:'EARTH',rarity:'COMMON',level:1,hp:125,attack:14,image:'🌿',description:'A sturdy guardian born beneath ancient roots.'},
{id:'z-004',name:'Zephyroo',element:'AIR',rarity:'RARE',level:1,hp:90,attack:23,image:'🌪️',description:'A swift wind creature that strikes first.'},
{id:'z-005',name:'Dusklaw',element:'SHADOW',rarity:'EPIC',level:1,hp:105,attack:25,image:'🐺',description:'A mysterious hunter from the twilight realm.'},
{id:'z-006',name:'Emberdrake',element:'FIRE',rarity:'LEGENDARY',level:1,hp:145,attack:30,image:'🐉',description:'An ancient dragon whose scales hold living fire.'}];
export const evolutionChains:Record<string,EvolutionForm[]>={
'z-001':[{name:'Blazetail',image:'🦊',description:'Flameling evolves into a swift flame fox.',rarity:'UNCOMMON',requiredLevel:5,hpBonus:25,attackBonus:8},{name:'Infernavulp',image:'🦊🔥',description:'A blazing guardian wrapped in eternal fire.',rarity:'RARE',requiredLevel:10,hpBonus:45,attackBonus:15}],
'z-002':[{name:'Tidefin',image:'🐬',description:'Aquaffin becomes a powerful ocean swimmer.',rarity:'RARE',requiredLevel:5,hpBonus:30,attackBonus:7},{name:'Abyssorca',image:'🐋',description:'A mighty deep-sea protector.',rarity:'EPIC',requiredLevel:10,hpBonus:55,attackBonus:14}],
'z-003':[{name:'Thornback',image:'🦔',description:'Mossbit grows a living armor of roots.',rarity:'UNCOMMON',requiredLevel:5,hpBonus:40,attackBonus:6},{name:'Elderbloom',image:'🌳',description:'An ancient forest titan awakens.',rarity:'RARE',requiredLevel:10,hpBonus:70,attackBonus:12}],
'z-004':[{name:'Galehopper',image:'🦅',description:'Zephyroo takes flight on powerful wings.',rarity:'EPIC',requiredLevel:5,hpBonus:20,attackBonus:10},{name:'Stormcrest',image:'🦅⚡',description:'A master of the skies and thunder.',rarity:'EPIC',requiredLevel:10,hpBonus:40,attackBonus:18}],
'z-005':[{name:'Nightmaw',image:'🐈‍⬛',description:'Dusklaw becomes a silent shadow stalker.',rarity:'EPIC',requiredLevel:5,hpBonus:30,attackBonus:11},{name:'Dreadfang',image:'🐉',description:'A legendary beast born from darkness.',rarity:'LEGENDARY',requiredLevel:10,hpBonus:55,attackBonus:20}],
'z-006':[{name:'Cinderwyrm',image:'🐲',description:'Emberdrake awakens its ancient fire.',rarity:'LEGENDARY',requiredLevel:5,hpBonus:45,attackBonus:12},{name:'Solarion',image:'🐉☀️',description:'The ultimate solar dragon form.',rarity:'MYTHIC',requiredLevel:10,hpBonus:80,attackBonus:22}]
};
export const starterMonster=monsters[0];
export const maps=[
{id:'meadow',name:'Verdant Meadow',level:'1–5',reward:'200 ZOON / WIN',rewardAmount:200,icon:'🌱',enemy:'Moss Golem',enemyImage:'🪨',enemyHp:72,enemyAttack:9},
{id:'cinder',name:'Cinder Canyon',level:'5–10',reward:'400 ZOON / WIN',rewardAmount:400,icon:'🌋',enemy:'Ash Hound',enemyImage:'🐺',enemyHp:105,enemyAttack:13},
{id:'frost',name:'Frostfang Peak',level:'10–18',reward:'800 ZOON / WIN',rewardAmount:800,icon:'❄️',enemy:'Frost Wyrm',enemyImage:'🐲',enemyHp:145,enemyAttack:17},
{id:'storm',name:'Tempest Highlands',level:'18–25',reward:'1,000 ZOON / WIN',rewardAmount:1000,icon:'⛈️',enemy:'Storm Roc',enemyImage:'🦅',enemyHp:190,enemyAttack:22},
{id:'abyss',name:'Mythic Abyss',level:'25+',reward:'2,000 ZOON / WIN',rewardAmount:2000,icon:'🌌',enemy:'Abyssal Dragon',enemyImage:'🐉',enemyHp:250,enemyAttack:28}];
