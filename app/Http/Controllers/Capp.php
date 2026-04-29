<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Repositories\Informasi\RIapp;
use App\Helpers\ProsesData\HPDproperty;

class Capp extends Controller
{
    private $i;
    public function __construct(RIapp $I)
    {
        $this->i = $I;
    }

    public function index(){
        $array = $this->i->__dtIklanProperti();
        $randomKey = array_rand($array);
        
        $seen = [];
        $unique = [];
        foreach ($array as $obj) {
            if (!in_array($obj[7], $seen)) {
                $seen[] = $obj[7];
                $unique[] = $obj;
            }
        }


        // dd($array[$randomKey]);
        return view('index',[
            "app"=>$this->i->__dtApp(),
            "region"=>$unique,
            "iklan"=>$array,
            "dt"=>$array[$randomKey]
        ]);
        // return $this->i->ins($request); 
    }
    public function buy(){ 

        $dtProperti = HPDproperty::filter($this->i->__dtIklanProperti(),"For Sale");
        return view('public.page.buy',array_merge(
            $dtProperti,
            [
                "app"=>$this->i->__dtApp(),
            ]
        ));
    }
    public function rent(){
        $dtProperti = HPDproperty::filter($this->i->__dtIklanProperti(),"For Lease");
        return view('public.page.rent',array_merge(
            $dtProperti,
            [
                "app"=>$this->i->__dtApp(),
            ]
        ));  
    }
    public function sell(){
        return view('index',[
            "app"=>$this->i->__dtApp(),
            "region"=>$this->i->__dtRegion(),
            "iklan"=>$this->i->__dtIklanProperti()
        ]);
        // return $this->i->ins($request); 
    }
    public function region($code){
        $dtProperti = HPDproperty::filter($this->i->__dtIklanProperti(),$code,7);
        return view('public.page.region',array_merge(
            $dtProperti,
            [
                "app"=>$this->i->__dtApp(),
                "code"=>$code
            ]
        ));  
    }
    public function detail($code){
        $code = base64_decode($code);
        $dtProperti = HPDproperty::filter($this->i->__dtIklanProperti(),$code,5);
        $dtDetail = HPDproperty::filterDetail($this->i->__detailProperty(),$code);

        // dd(array_merge(
        //     $dtProperti,
        //     [
        //         "app"=>$this->i->__dtApp(),
        //         "code"=>$code
        //     ],
        //     $dtDetail
        // ));
        return view('public.page.detailProperty',array_merge(
            $dtProperti,
            [
                "app"=>$this->i->__dtApp(),
                "code"=>$code
            ],
            $dtDetail
        ));  
    }

    public function commingSoon(){
        return view('index',[
            "app"=>$this->i->__dtApp(),
            "region"=>$this->i->__dtRegion(),
            "iklan"=>$this->i->__dtIklanProperti()
        ]);
        // return $this->i->ins($request); 
    }    
}
