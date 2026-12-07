from playwright.sync_api import sync_playwright,expect
from pathlib import Path
import json, tempfile, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
# Run from the repository root with Playwright for Python and Google Chrome.
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
http=ThreadingHTTPServer(("127.0.0.1",0),Handler)
threading.Thread(target=http.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{http.server_address[1]}/"
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel="chrome")
 for width in (1280,390):
    c=browser.new_context(viewport={"width":width,"height":850},accept_downloads=True)
    page=c.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(url)
    assert page.evaluate("new Set(courses.map(courseKey)).size===courses.length"), "Public course keys must stay unique"
    page.locator('[data-track=executive]').click()
    expect(page.locator('#track')).to_have_value('executive')
    first=page.locator('#catalog article').first;first.locator('.checks [data-done]').check();first.locator('.checks [data-save]').check()
    expect(page.locator('#path-status')).to_contain_text('1 of 9')
    page.reload();expect(page.locator('#track')).to_have_value('executive')
    page.get_by_role('button',name='Next unfinished lesson',exact=True).click();expect(page.locator('#catalog article').nth(1)).to_be_focused()
    target=page.locator('#catalog .checks a').nth(1);target.click();expect(page.locator('article:focus')).to_contain_text('Course link')
    shared=c.browser.new_context();p=shared.new_page();p.goto(page.url);expect(p.locator('article:focus')).to_be_visible();expect(p.locator('#donenum')).to_have_text('0');shared.close()
    page.locator('#custom-builder summary').click();page.locator('#subject-choices input').first.check();page.locator('#suggest-path').click()
    expect(page.locator('#chosen-lessons li')).to_have_count(2)
    page.locator('#chosen-lessons li').first.get_by_role('button',name='Move',exact=False).nth(1).click()
    page.locator('#start-custom').click();expect(page.locator('#track')).to_have_value('custom')
    page.reload();expect(page.locator('#catalog article')).to_have_count(2)
    path_href=page.get_by_role('link',name='Share course sequence').get_attribute('href')
    fresh=browser.new_context();visitor=fresh.new_page();visitor.goto(url+path_href)
    expect(visitor.locator('#track')).to_have_value('shared');expect(visitor.locator('#catalog article')).to_have_count(2)
    assert visitor.evaluate("localStorage.length")==0
    visitor.get_by_role('button',name='Start this pathway').click();expect(visitor.locator('#track')).to_have_value('custom');expect(visitor.locator('#donenum')).to_have_text('0')
    fresh.close()
    page.locator('.backup summary').click()
    with page.expect_download() as info:page.locator('#export-path').click()
    f=Path(tempfile.gettempdir())/f'hu-backup-{width}.json';info.value.save_as(f)
    data=json.loads(f.read_text());assert data['active']=='custom' and len(data['completed'])==1
    page.locator('#restore-path').set_input_files({"name":"bad.json","mimeType":"application/json","buffer":b'{"version":1}'})
    expect(page.locator('#backup-message')).to_contain_text('not a Highland')
    c2=browser.new_context();p=c2.new_page();p.goto(url);expect(p.locator('#donenum')).to_have_text('0')
    p.locator('.backup summary').click();p.on('dialog',lambda dialog:dialog.accept());p.locator('#restore-path').set_input_files(f)
    expect(p.locator('#track')).to_have_value('custom');expect(p.locator('#donenum')).to_have_text('1');expect(p.locator('#catalog article')).to_have_count(2)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    c2.close();c.close();f.unlink()
    print(width,'PASS')
 browser.close()
http.shutdown()
