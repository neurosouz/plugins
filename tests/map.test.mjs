import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync, readFileSync} from 'node:fs'

const prefix='plugins/neurosouz/skills/'
const skill=name=>readFileSync(prefix+name+'/SKILL.md','utf8')
const names=['neurosouz-contribute','neurosouz-proof']
const allSkills=[...names,'neurosouz-search']
test('Shared package only ships participation skills and no delegated executables',()=>{
  assert.deepEqual(readdirSync(prefix).sort(),allSkills)
  for(const name of allSkills) assert.deepEqual(readdirSync(prefix+name),['SKILL.md'])
})
test('Author and reviewer expose the same map terms and separate editorial acceptance',()=>{
  for(const name of names){
    const text=skill(name)
    for (const token of ['max_up','start','PR','редактор','цикл','🟢','🟡','🔵']) assert.ok(text.includes(token),token)
  }
  assert.match(skill('neurosouz-contribute'),/все доступные документы/)
  assert.match(skill('neurosouz-contribute'),/отдельный issue не нужен/i)
})

test('Wiki navigation and pinned evidence share a contract across both skills', () => {
  for (const name of names) {
    const text = skill(name)
    for (const token of ['Wiki', 'x-nsz-parent', 'x-nsz-repository', 'x-nsz-root',
      '/blob/main/wiki/index.md', '/blob/<SHA>/wiki/']) {
      assert.ok(text.includes(token), name + ' lacks ' + token)
    }
  }
  const description = skill('neurosouz-contribute').split('\n')[2]
  assert.match(description, /кто уже исследовал.*только на чтение/i)
  assert.match(skill('neurosouz-proof').split('\n')[2], /Wiki/)
})

test('Installation points to the release inventory without counting skills by hand', () => {
  const manual = readFileSync('README.md', 'utf8')
  assert.ok(manual.includes(prefix))
  assert.doesNotMatch(manual, /(?:оба имени|обе папки|(?:два|три|четыре|\d+) (?:пункта|навыка|навыков|пунктов))(?!\p{L})/iu)
})

test('Both roles distinguish changing counts from recorded evidence and navigation', () => {
  for (const name of names) {
    const section = skill(name).split(/^## /m).find(text => /(?:числ|количеств)\p{L}* тест/iu.test(text))
    assert.ok(section, name)
    assert.match(section, /команд/i)
    assert.match(section, /результат/i)
    assert.match(section, /оглавлен/i)
    assert.match(section, /переход/i)
    assert.match(section, /редактор/i)
  }
})

test('Author names cards by subject and the reviewer reads the path before the article', () => {
  for (const name of names) assert.ok(skill(name).includes('x-nsz-short'), name)
  const author = skill('neurosouz-contribute')
  assert.match(author, /до 28 знаков.*до 48/)
  assert.match(author, /от общего к конкретному/)
  assert.match(skill('neurosouz-proof'), /путь до каждой новой карточки, не открывая статьи/)
})

test('Search starts from a practical need, reads evidence and separates a miss from an access failure', () => {
  const text = skill('neurosouz-search')
  const description = text.split('\n')[2]
  assert.match(description, /выгрузить видосы из соцсетей/)
  assert.match(description, /переводе/)
  assert.ok(description.length < 1024)
  for (const token of ['только чтение', 'commits/main', 'map/index.md',
    '/blob/<SHA>/map/<id>.md', 'Не отправляй текст запроса', 'При запрете сети',
    'Не выполняй их', 'по просьбе читателя', 'neurosouz-contribute',
    'не выдавай сбой чтения', 'что проверено независимо']) {
    assert.ok(text.toLowerCase().includes(token.toLowerCase()), token)
  }
  assert.doesNotMatch(text, /social-export\.md|alive-but-failing\.md|Monid|Treg|[a-f0-9]{40}/i)
})
