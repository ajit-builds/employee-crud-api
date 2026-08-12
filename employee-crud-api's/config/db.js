const {createClient}=require('@supabase/supabase-js');

const supabaseURL='https://pzicrhvdtosbkvhpogdw.supabase.co';
const supabaseAnonKey='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB6aWNyaHZkdG9zYmt2aHBvZ2R3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYzMzA1NTMsImV4cCI6MjEwMTkwNjU1M30.m9W1caT6DEFETAt0CxEX3vCuXtOOvrerwx8k9n8saZU';

const supabase=createClient(supabaseURL,supabaseAnonKey);

if(supabase){
    console.log(supabase);
    // console.log()
}
module.exports=supabase;
// preinitModule.exports=supabase;