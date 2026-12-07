"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {checkMeal,checkCustom,parseCases,checkCases}=require("../labs.js");
const response="Day 1: Soup, $5\nDay 2: Tacos, $8\nDay 3: Curry, $9\nTotal: $22";
test("reconciles dishes, days, arithmetic and a budget including exact-boundary values",()=>{
  assert.ok(checkMeal(response,22).every(r=>r.pass));
  assert.equal(checkMeal(response,21).find(r=>r.label==="Within budget").pass,false);
  for(const [reply,label] of [[response.replace("$8","$3"),"Menu and prices"],[response.replace("$22","$19"),"Total adds up"],[response.replace("Curry","unlisted"),"Total adds up"],[response.replace("Day 3","Day 2"),"Three different dinners"],[response+"\nextra meal","Scorable response"],[response+"\nTotal: $22","Total adds up"]]){
    assert.equal(checkMeal(reply,22).find(r=>r.label===label).pass,false);
  }
});
test("custom goals score only observable wording and length",()=>{
 assert.deepEqual(checkCustom("Meet Tuesday at noon","tuesday at noon",4).map(r=>r.pass),[true,true]);
 assert.deepEqual(checkCustom("Meet tomorrow after work","tuesday at noon",3).map(r=>r.pass),[false,false]);
});
test("scores actions from actual decisions, including missing, duplicate and unapproved actions",()=>{
 assert.ok(checkCases(parseCases("A: draft\nB: ask\nC: approve")).every(x=>x.pass));
 assert.deepEqual(checkCases(parseCases("A: draft\nC: reserve")).map(x=>x.pass),[true,false,false]);
 assert.equal(parseCases("A: draft\nA: reserve"),null);
 assert.equal(parseCases("C: approved and booked"),null);
});
