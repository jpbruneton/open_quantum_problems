#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <omp.h>
#include <vector>

// Input coefficients have absolute error at most 1/Q. Box coordinates are
// dyadic integers divided by S. Entropies throughout the checker are in nats.
using I=std::int64_t;
using Wide=__int128_t;
using Point=std::array<I,8>;
using Form=std::array<I,25>;
constexpr I Q=I(1)<<40, S=I(1)<<15, G=I(1)<<20;
constexpr I amp_scale=I(1)<<22, amp_div=S*(Q/amp_scale);
constexpr I monomial_bound=41;
static_assert(amp_scale*amp_scale/(S*S)==(I(1)<<14));
static_assert(G*S*S/(amp_scale*amp_scale)==64);
std::array<Form,30> forms;
std::array<std::array<I,10>,30> amplitudes;
std::vector<I> ent(G+1);
I target;

I floor_ratio(I a,I b){assert(b>0);return a/b-(a%b<0);}
I ceil_ratio(I a,I b){return -floor_ratio(-a,b);}
I product_floor(I a,I b){
    // Arithmetic right shift of a negative integer rounds down on this target.
    static_assert((Wide(-1)>>40)==-1);
    return I((Wide(a)*b)>>40);
}
I log_series(I y){
    I sum=0,power=y,square=product_floor(y,y);
    for(int k=1;power>0;k+=2){sum+=power/k;power=product_floor(power,square);}
    return 2*sum;
}
void make_table(){
    I ln2=log_series(Q/3);
    for(I i=1;i<G;++i){
        I m=i;int j=0;
        while(m<G){m*=2;++j;}
        I y=(2*G-m)*Q/(2*G+m);
        ent[i]=I((Wide(i)*((j-1)*ln2+log_series(y)))>>20);
    }
}
I sq(I x){return x*x;}
struct Counts {
    I strict=0,local=0,outside=0,nodes=0;int depth=0;
};

// Lower bound for D times the sum of entropy chords minus the target.
// Coefficient order is five diagonals, then real and imaginary cross
// terms for each pair in lexicographic order (amplitude 0 is fixed at 1).
Wide form_lower(const Form& k,const Point& x,const Point& r){
    Wide value=Wide(k[0])*S*S;
    Point grad{};
    for(int j=0;j<4;++j){
        int a=2*j,b=a+1;
        value+=Wide(k[j+1])*(sq(x[a])+sq(x[b]));
        value+=Wide(std::min<I>(0,k[j+1]))*(sq(r[a])+sq(r[b]));
        grad[a]=2*k[j+1]*x[a]+k[5+a]*S;grad[b]=2*k[j+1]*x[b]+k[5+b]*S;
        value+=Wide(k[5+a])*x[a]*S+Wide(k[5+b])*x[b]*S;
    }
    int column=13;
    for(int j=0;j<4;++j)for(int l=j+1;l<4;++l){
        int a=2*j,b=a+1,c=2*l,d=c+1;
        I u=k[column++],v=k[column++];
        value+=Wide(u)*(x[a]*x[c]+x[b]*x[d])+Wide(v)*(x[a]*x[d]-x[b]*x[c]);
        value-=Wide(std::abs(u))*(r[a]*r[c]+r[b]*r[d])+Wide(std::abs(v))*(r[a]*r[d]+r[b]*r[c]);
        grad[a]+=u*x[c]+v*x[d];grad[b]+=u*x[d]-v*x[c];
        grad[c]+=u*x[a]-v*x[b];grad[d]+=u*x[b]+v*x[a];
    }
    for(int i=0;i<8;++i)value-=Wide(std::abs(grad[i]))*r[i];
    return value;
}

void prove(Point x,Point r,int depth,Counts& counts){
    ++counts.nodes;counts.depth=std::max(counts.depth,depth);
    I dl=S*S,dh=S*S,tail_hi=0,second_hi=0;
    for(int j=0;j<4;++j){
        int a=2*j,b=a+1;
        I ra=std::abs(x[a]),rb=std::abs(x[b]);
        I lo=sq(std::max<I>(0,ra-r[a]))+sq(std::max<I>(0,rb-r[b]));
        I hi=sq(ra+r[a])+sq(rb+r[b]);
        if(lo>S*S || (j<2 && 4*std::max<I>(0,rb-r[b])>3*(ra+r[a])) || (j>0 && lo>second_hi)){
            ++counts.outside;return;
        }
        dl+=lo;dh+=hi;
        if(j==0)second_hi=hi;
        else tail_hi+=hi;
    }
    I local_num=sq(std::abs(S+x[0])+r[0])+sq(std::abs(x[1])+r[1])+2*tail_hi;
    if(local_num*65536<2*dl){++counts.local;return;}

    Form hull{};
    for(int j=0;j<5;++j)hull[j]=-target;
    I first=0,second=0;
    for(int idx=0;idx<30;++idx){
        const auto& a=amplitudes[idx];
        I re=a[0]*S,im=a[1]*S,er=9*S,ei=9*S;
        for(int j=0;j<4;++j){
            I b=a[2*j+2],c=a[2*j+3];
            re+=b*x[2*j]-c*x[2*j+1];im+=b*x[2*j+1]+c*x[2*j];
            er+=std::abs(b)*r[2*j]+std::abs(c)*r[2*j+1];
            ei+=std::abs(b)*r[2*j+1]+std::abs(c)*r[2*j];
        }
        I lr=std::max<I>(0,std::abs(re)-er)/amp_div,li=std::max<I>(0,std::abs(im)-ei)/amp_div;
        I hr=(std::abs(re)+er+amp_div-1)/amp_div,hi=(std::abs(im)+ei+amp_div-1)/amp_div;
        I lower=sq(lr)+sq(li),upper=sq(hr)+sq(hi);
        if(idx%5==0)first=second=0;
        if(idx>=5){
            if(lower>first){second=first;first=lower;}else second=std::max(second,lower);
            if(first+second>(S*S+second_hi)*(I(1)<<14)){++counts.outside;return;}
        }
        I left=std::max<I>(0,64*lower/dh),right=std::min<I>(G,(64*upper+dl-1)/dl);
        assert(left<=right && left<=G);
        I slope=0,intercept=ent[left];
        if(left<right){
            slope=floor_ratio((ent[right]-ent[left])*G,right-left);
            intercept-=ceil_ratio(slope*left,G);
        }
        assert(std::abs(slope)<20*Q && std::abs(intercept)<21*Q);
        for(int j=0;j<25;++j)hull[j]+=product_floor(slope,forms[idx][j]);
        for(int j=0;j<5;++j)hull[j]+=intercept;
        hull[0]-=monomial_bound*(1+(std::abs(slope)+Q-1)/Q);
    }
    if(form_lower(hull,x,r)>0){++counts.strict;return;}
    int j=std::max_element(r.begin(),r.end())-r.begin();
    if(r[j]<2){std::cerr<<"Unresolved terminal box at depth "<<depth<<std::endl;std::abort();}
    r[j]/=2;x[j]-=r[j];prove(x,r,depth+1,counts);
    x[j]+=2*r[j];prove(x,r,depth+1,counts);
}
int main(int argc,char** argv){
    std::cin>>target;assert(target>7*Q && target<8*Q);
    for(auto& row:forms)for(I& v:row){std::cin>>v;assert(std::abs(v)<=Q);}
    for(auto& row:amplitudes)for(I& v:row){std::cin>>v;assert(std::abs(v)<=Q);}
    assert(std::cin);make_table();
    const int level=argc>1?std::atoi(argv[1]):12;
    assert(level>=0 && level<=24);
    const int first=argc>2?std::atoi(argv[2]):0,last=argc>3?std::atoi(argv[3]):(1<<level);
    assert(first>=0 && first<last && last<=1<<level);
    #pragma omp parallel for schedule(dynamic,1)
    for(int tile=first;tile<last;++tile){
        Point x{-S/2,S/2,-S/2,0,0,0,0,0},r{S/2,S/2,S/2,S,S,S,S,S};
        for(int i=0;i<level;++i){
            int j=std::max_element(r.begin(),r.end())-r.begin();r[j]/=2;
            x[j]+=(tile & (1u<<(level-1-i)))?r[j]:-r[j];
        }
        Counts c;prove(x,r,level,c);
        #pragma omp critical
        std::cout<<tile<<" "<<c.strict<<" "<<c.local<<" "<<c.outside<<" "<<c.nodes<<" "<<c.depth<<std::endl;
    }
}
