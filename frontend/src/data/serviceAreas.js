// Service-area tables supplied by the client (Extended Pickup Service).
export const AREA_GROUPS = [
  {
    state: 'Pennsylvania',
    headers: ['Service area', 'Surrounding cities / counties', 'Major airport'],
    rows: [
      ['Hershey–Harrisburg', 'Palmyra, Lebanon, Harrisburg, Hershey', 'MDT – Harrisburg International'],
      ['Lancaster–York', 'Lancaster, York, Ephrata, Lititz', 'LNS – Lancaster Airport'],
      ['Philadelphia Metro', 'Philadelphia, King of Prussia, Bucks County, Chester County', 'PHL – Philadelphia International'],
      ['Lehigh Valley', 'Allentown, Bethlehem, Easton', 'ABE – Lehigh Valley International'],
      ['Scranton–Wilkes-Barre', 'Scranton, Wilkes-Barre, Hazleton', 'AVP – Wilkes-Barre/Scranton International'],
      ['Pittsburgh Metro', 'Pittsburgh, Monroeville, Washington', 'PIT – Pittsburgh International'],
      ['State College', 'State College, Altoona, Bellefonte', 'SCE – University Park'],
      ['Erie Metro', 'Erie, Meadville', 'ERI – Erie International'],
    ],
  },
  {
    state: 'New York',
    headers: ['Service area', 'Surrounding cities / areas', 'Major airport'],
    rows: [
      ['New York City Metro', 'Manhattan, Brooklyn, Queens, Bronx, Staten Island', 'JFK, LGA'],
      ['Newark–New York Metro', 'Newark, Jersey City, Hoboken', 'EWR – Newark Liberty (New Jersey)'],
      ['Long Island', 'Nassau, Suffolk, Huntington', 'ISP – Long Island MacArthur'],
      ['Hudson Valley', 'Poughkeepsie, Newburgh, Westchester', 'HPN – Westchester County'],
      ['Albany Capital Region', 'Albany, Troy, Schenectady', 'ALB – Albany International'],
      ['Buffalo–Niagara', 'Buffalo, Niagara Falls', 'BUF – Buffalo Niagara'],
      ['Rochester Metro', 'Rochester, surrounding communities', 'ROC – Frederick Douglass Greater Rochester'],
      ['Syracuse Metro', 'Syracuse, Auburn', 'SYR – Syracuse Hancock'],
    ],
  },
  {
    state: 'New Jersey',
    headers: ['Service area', 'Surrounding cities / areas', 'Major airport'],
    rows: [
      ['Northern New Jersey', 'Newark, Jersey City, Hoboken', 'EWR'],
      ['Central New Jersey', 'Princeton, New Brunswick, Edison', 'TTN – Trenton Mercer'],
      ['Jersey Shore', 'Atlantic City, Toms River, Ocean City', 'ACY – Atlantic City International'],
      ['South Jersey', 'Cherry Hill, Camden, Vineland', 'PHL (Philadelphia)'],
    ],
  },
  {
    state: 'Maryland',
    headers: ['Service area', 'Surrounding cities / areas', 'Major airport'],
    rows: [
      ['Baltimore Metro', 'Baltimore, Towson, Columbia', 'BWI – Baltimore/Washington International'],
      ['Annapolis Region', 'Annapolis, Severna Park', 'BWI'],
      ['Western Maryland', 'Hagerstown, Frederick, Cumberland', 'HGR – Hagerstown Regional'],
      ['Eastern Shore', 'Salisbury, Ocean City, Cambridge', 'SBY – Salisbury Regional'],
    ],
  },
  {
    state: 'Washington, D.C. & Virginia',
    headers: ['Service area', 'Surrounding cities / areas', 'Major airport'],
    rows: [
      ['Washington, D.C. Metro', 'Washington, Arlington, Alexandria', 'DCA – Reagan National'],
      ['Northern Virginia', 'Fairfax, Reston, Tysons, Leesburg', 'IAD – Washington Dulles'],
      ['Richmond Metro', 'Richmond, Midlothian, Petersburg', 'RIC – Richmond International'],
      ['Virginia Beach–Norfolk', 'Norfolk, Virginia Beach, Chesapeake', 'ORF – Norfolk International'],
      ['Charlottesville Region', 'Charlottesville, Waynesboro', 'CHO – Charlottesville Albemarle'],
    ],
  },
  {
    state: 'Delaware',
    headers: ['Service area', 'Surrounding cities / areas', 'Major airport'],
    rows: [
      ['Wilmington Metro', 'Wilmington, Newark, New Castle', 'ILG – Wilmington Airport'],
      ['Dover Region', 'Dover, Smyrna, Milford', 'ILG / PHL'],
      ['Southern Delaware', 'Rehoboth Beach, Lewes, Georgetown', 'GED – Delaware Coastal Airport'],
    ],
  },
  {
    state: 'West Virginia',
    headers: ['Service area', 'Surrounding cities / areas', 'Major airport'],
    rows: [
      ['Eastern Panhandle', 'Martinsburg, Charles Town, Harpers Ferry', 'MRB – Eastern WV Regional'],
      ['Charleston Metro', 'Charleston, South Charleston', 'CRW – Yeager Airport'],
      ['Morgantown Region', 'Morgantown, Fairmont', 'MGW – Morgantown Municipal'],
    ],
  },
  {
    state: 'Ohio',
    headers: ['Service area', 'Surrounding cities / areas', 'Major airport'],
    rows: [
      ['Cleveland Metro', 'Cleveland, Akron, Lorain', 'CLE – Cleveland Hopkins'],
      ['Columbus Metro', 'Columbus, Dublin, Westerville', 'CMH – John Glenn Columbus'],
      ['Cincinnati Metro', 'Cincinnati, surrounding communities', 'CVG – Cincinnati/Northern Kentucky'],
      ['Youngstown Region', 'Youngstown, Warren', 'YNG – Youngstown-Warren'],
    ],
  },
  {
    state: 'Extended Northeast',
    headers: ['State', 'Service area', 'Major airport'],
    rows: [
      ['Connecticut', 'Hartford, New Haven', 'BDL – Bradley International'],
      ['Massachusetts', 'Boston, Worcester', 'BOS – Boston Logan'],
      ['Rhode Island', 'Providence', 'PVD – Rhode Island T.F. Green'],
      ['Vermont', 'Burlington', 'BTV – Burlington International'],
    ],
  },
];
